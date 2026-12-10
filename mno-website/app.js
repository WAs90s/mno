var ul="160";var Kf=0,Lh=1,Jf=2;var so=1,Zf=2,ei=3,Gn=0,Nt=1,qt=2;var zn=0,Mi=1,Dn=2,Dh=3,Ih=4,dl=5,qi=100,Qf=101,$f=102,Uh=103,Nh=104,fl=200,ep=201,tp=202,np=203,_c=204,Mc=205,ip=206,sp=207,rp=208,pl=209,ap=210,op=211,cp=212,lp=213,hp=214,up=0,dp=1,fp=2,Ca=3,pp=4,mp=5,gp=6,bp=7,gd=0,xp=1,vp=2,Ei=0,yp=1,_p=2,Mp=3,Ep=4,wp=5,Tp=6,Fh="attached",Sp="detached",bd=300,Fs=301,Os=302,Ec=303,wc=304,ro=306,Zi=1e3,gn=1001,Tr=1002,Lt=1003,Pa=1004;var xr=1005;var Kt=1006,ml=1007;var wi=1008;var Vn=1009,Ap=1010,Rp=1011,gl=1012,xd=1013,yi=1014,ni=1015,In=1016,vd=1017,yd=1018,Yi=1020,Cp=1021,yn=1023,Pp=1024,Lp=1025,Ki=1026,Hs=1027,bl=1028,_d=1029,Dp=1030,Md=1031,Ed=1033,Ho=33776,Bo=33777,ko=33778,zo=33779,Oh=35840,Hh=35841,Bh=35842,kh=35843,wd=36196,zh=37492,Vh=37496,Gh=37808,Wh=37809,qh=37810,Xh=37811,jh=37812,Yh=37813,Kh=37814,Jh=37815,Zh=37816,Qh=37817,$h=37818,eu=37819,tu=37820,nu=37821,Vo=36492,iu=36494,su=36495,Ip=36283,ru=36284,au=36285,ou=36286,Up=2200,Np=2201,Fp=2202,Bs=2300,Qi=2301,Go=2302,Ps=2400,Ls=2401,La=2402,xl=2500,Op=2501,Td=0,ao=1,Hr=2,Sd=3e3,Ji=3001,Hp=3200,Bp=3201,oo=0,kp=1,_n="",Ye="srgb",Ot="srgb-linear",vl="display-p3",co="display-p3-linear",Da="linear",_t="srgb",Ia="rec709",Ua="p3";var ti=7680,Ad=7681;var Rd=517;var Na=519,zp=512,Vp=513,Gp=514,Cd=515,Wp=516,qp=517,Xp=518,jp=519,Tc=35044;var cu="300 es",Sc=1035,ii=2e3,Fa=2001,si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,vr=Math.PI/180,ks=180/Math.PI;function Ln(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Wt(i,e,t){return Math.max(e,Math.min(t,i))}function yl(i,e){return(i%e+e)%e}function Yp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kp(i,e,t){return i!==e?(t-i)/(e-i):0}function yr(i,e,t){return(1-t)*i+t*e}function Jp(i,e,t,n){return yr(i,e,1-Math.exp(-t*n))}function Zp(i,e=1){return e-Math.abs(yl(i,e*2)-e)}function Qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tm(i,e){return i+Math.random()*(e-i)}function nm(i){return i*(.5-Math.random())}function im(i){i!==void 0&&(lu=i);let e=lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sm(i){return i*vr}function rm(i){return i*ks}function Ac(i){return(i&i-1)===0&&i!==0}function am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Oa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function om(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt={DEG2RAD:vr,RAD2DEG:ks,generateUUID:Ln,clamp:Wt,euclideanModulo:yl,mapLinear:Yp,inverseLerp:Kp,lerp:yr,damp:Jp,pingpong:Zp,smoothstep:Qp,smootherstep:$p,randInt:em,randFloat:tm,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:Ac,ceilPowerOfTwo:am,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:om,normalize:bt,denormalize:kn},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],v=s[1],x=s[4],_=s[7],E=s[2],w=s[5],T=s[8];return r[0]=a*b+o*v+c*E,r[3]=a*g+o*x+c*w,r[6]=a*p+o*_+c*T,r[1]=l*b+h*v+u*E,r[4]=l*g+h*x+u*w,r[7]=l*p+h*_+u*T,r[2]=d*b+f*v+m*E,r[5]=d*g+f*x+m*w,r[8]=d*p+f*_+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new rt;function Pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=Sr("canvas");return i.style.display="block",i}var hu={};function _r(i){i in hu||(hu[i]=!0,console.warn(i))}var uu=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),du=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zr={[Ot]:{transfer:Da,primaries:Ia,toReference:i=>i,fromReference:i=>i},[Ye]:{transfer:_t,primaries:Ia,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[co]:{transfer:Da,primaries:Ua,toReference:i=>i.applyMatrix3(du),fromReference:i=>i.applyMatrix3(uu)},[vl]:{transfer:_t,primaries:Ua,toReference:i=>i.convertSRGBToLinear().applyMatrix3(du),fromReference:i=>i.applyMatrix3(uu).convertLinearToSRGB()}},lm=new Set([Ot,co]),ft={enabled:!0,_workingColorSpace:Ot,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!lm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Zr[e].toReference,s=Zr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Zr[i].primaries},getTransfer:function(i){return i===_n?Da:Zr[i].transfer}};function Us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Ha=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=Sr("canvas")),hs.width=e.width,hs.height=e.height;let n=hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Us(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Us(t[n]/255)*255):t[n]=Us(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,Ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ln(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,Xt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gn,s=gn,r=Kt,a=wi,o=yn,c=Vn,l=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ln(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(_r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ji?Ye:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return _r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ye?Ji:Sd}set encoding(e){_r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ji?Ye:_n}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=bd;Xt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(f+1)/2,E=(p+1)/2,w=(h+d)/4,T=(u+b)/4,A=(m+g)/4;return x>_&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=T/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends si{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(_r("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ji?Ye:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},St=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ka=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cc=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*b,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),w=Math.atan2(E,p*v);g=Math.sin(g*w)/E,o=Math.sin(o*w)/E}let _=o*v;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+b*_,g===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new R,fu=new We,Ge=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),$r.subVectors(this.max,cr),us.subVectors(e.a,cr),ds.subVectors(e.b,cr),fs.subVectors(e.c,cr),mi.subVectors(ds,us),gi.subVectors(fs,ds),ki.subVectors(us,fs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,mi.z,0,-mi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!Yo(t,us,ds,fs,$r)||(t=[1,0,0,0,1,0,0,0,1],!Yo(t,us,ds,fs,$r))?!1:(ea.crossVectors(mi,gi),t=[ea.x,ea.y,ea.z],Yo(t,us,ds,fs,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new R,new R,new R,new R,new R,new R,new R,new R],Rn=new R,Qr=new Ge,us=new R,ds=new R,fs=new R,mi=new R,gi=new R,ki=new R,cr=new R,$r=new R,ea=new R,zi=new R;function Yo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=e.dot(zi),l=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dm=new Ge,lr=new R,Ko=new R,cn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Ko)),this.expandByPoint(lr.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new R,Jo=new R,ta=new R,bi=new R,Zo=new R,na=new R,Qo=new R,$i=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jo.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Jo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ta),o=bi.dot(this.direction),c=-bi.dot(ta),l=bi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jo).addScaledVector(ta,d),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){Zo.subVectors(t,e),na.subVectors(n,e),Qo.crossVectors(Zo,na);let a=this.direction.dot(Qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);let c=o*this.direction.dot(na.crossVectors(bi,na));if(c<0)return null;let l=o*this.direction.dot(Zo.cross(bi));if(l<0||c+l>a)return null;let h=-o*bi.dot(Qo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,pm)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),xi.crossVectors(n,pn),xi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),xi.crossVectors(n,pn)),xi.normalize(),ia.crossVectors(pn,xi),s[0]=xi.x,s[4]=ia.x,s[8]=pn.x,s[1]=xi.y,s[5]=ia.y,s[9]=pn.y,s[2]=xi.z,s[6]=ia.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],v=n[3],x=n[7],_=n[11],E=n[15],w=s[0],T=s[4],A=s[8],y=s[12],M=s[1],D=s[5],N=s[9],O=s[13],L=s[2],F=s[6],k=s[10],Y=s[14],W=s[3],B=s[7],$=s[11],X=s[15];return r[0]=a*w+o*M+c*L+l*W,r[4]=a*T+o*D+c*F+l*B,r[8]=a*A+o*N+c*k+l*$,r[12]=a*y+o*O+c*Y+l*X,r[1]=h*w+u*M+d*L+f*W,r[5]=h*T+u*D+d*F+f*B,r[9]=h*A+u*N+d*k+f*$,r[13]=h*y+u*O+d*Y+f*X,r[2]=m*w+b*M+g*L+p*W,r[6]=m*T+b*D+g*F+p*B,r[10]=m*A+b*N+g*k+p*$,r[14]=m*y+b*O+g*Y+p*X,r[3]=v*w+x*M+_*L+E*W,r[7]=v*T+x*D+_*F+E*B,r[11]=v*A+x*N+_*k+E*$,r[15]=v*y+x*O+_*Y+E*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+b*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=u*g*l-b*d*l+b*c*f-o*g*f-u*c*p+o*d*p,x=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,_=h*b*l-m*u*l+m*o*f-a*b*f-h*o*p+a*u*p,E=m*u*c-h*b*c-m*o*d+a*b*d+h*o*g-a*u*g,w=t*v+n*x+s*_+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=v*T,e[1]=(b*d*r-u*g*r-b*s*f+n*g*f+u*s*p-n*d*p)*T,e[2]=(o*g*r-b*c*r+b*s*l-n*g*l-o*s*p+n*c*p)*T,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*T,e[4]=x*T,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*T,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*T,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*T,e[8]=_*T,e[9]=(m*u*r-h*b*r-m*n*f+t*b*f+h*n*p-t*u*p)*T,e[10]=(a*b*r-m*o*r+m*n*l-t*b*l-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*T,e[12]=E*T,e[13]=(h*b*s-m*u*s+m*n*d-t*b*d-h*n*g+t*u*g)*T,e[14]=(m*o*s-a*b*s-m*n*c+t*b*c+a*n*g-t*o*g)*T,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,v=c*l,x=c*h,_=c*u,E=n.x,w=n.y,T=n.z;return s[0]=(1-(b+p))*E,s[1]=(f+_)*E,s[2]=(m-x)*E,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+x)*T,s[9]=(g-v)*T,s[10]=(1-(d+b))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let l=1/r,h=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ii){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(o===ii)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Fa)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,f=(n+s)*h,m,b;if(o===ii)m=(a+r)*u,b=-2*u;else if(o===Fa)m=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new R,Cn=new Ve,fm=new R(0,0,0),pm=new R(1,1,1),xi=new R,ia=new R,pn=new R,pu=new Ve,mu=new We,Ht=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mm=0,gu=new R,ms=new We,Jn=new Ve,sa=new R,hr=new R,gm=new R,bm=new We,bu=new R(1,0,0),xu=new R(0,1,0),vu=new R(0,0,1),xm={type:"added"},vm={type:"removed"},pt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Ht,n=new We,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new rt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(vu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(hr,sa,this.up):Jn.lookAt(sa,hr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Jn),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(xm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pt.DEFAULT_UP=new R(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new R,Zn=new R,$o=new R,Qn=new R,gs=new R,bs=new R,yu=new R,ec=new R,tc=new R,nc=new R,ra=!1,ji=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),Zn.subVectors(n,t),$o.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Zn),c=Pn.dot($o),l=Zn.dot(Zn),h=Zn.dot($o),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,n,s,r,a,o,c){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),this.getInterpolation(e,t,n,s,r,a,o,c)}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),Zn.subVectors(e,t),Pn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Pn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,n),bs.subVectors(r,n),ec.subVectors(e,n);let c=gs.dot(ec),l=bs.dot(ec);if(c<=0&&l<=0)return t.copy(n);tc.subVectors(e,s);let h=gs.dot(tc),u=bs.dot(tc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(gs,a);nc.subVectors(e,r);let f=gs.dot(nc),m=bs.dot(nc);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(bs,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return yu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(yu,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(gs,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var j=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ye){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=yl(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ye){let n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ye){return ft.fromWorkingColorSpace($t.copy(this),e),Math.round(Wt($t.r*255,0,255))*65536+Math.round(Wt($t.g*255,0,255))*256+Math.round(Wt($t.b*255,0,255))}getHexString(e=Ye){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ye){ft.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Ye?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(aa);let n=yr(vi.h,aa.h,t),s=yr(vi.s,aa.s,t),r=yr(vi.l,aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new j;j.NAMES=Ld;var ym=0,en=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=Mi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=Mc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_c&&(n.blendSrc=this.blendSrc),this.blendDst!==Mc&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new R,oa=new Ce,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tc&&(e.usage=this.usage),e}};var za=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}};var _m=0,vn=new Ve,sc=new pt,xs=new R,mn=new Ge,ur=new Ge,Gt=new R,at=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?Va:za)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(mn.min,ur.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,ur.max),mn.expandByPoint(Gt)):(mn.expandByPoint(ur.min),mn.expandByPoint(ur.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Gt.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(e,l),Gt.add(xs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<o;M++)l[M]=new R,h[M]=new R;let u=new R,d=new R,f=new R,m=new Ce,b=new Ce,g=new Ce,p=new R,v=new R;function x(M,D,N){u.fromArray(s,M*3),d.fromArray(s,D*3),f.fromArray(s,N*3),m.fromArray(a,M*2),b.fromArray(a,D*2),g.fromArray(a,N*2),d.sub(u),f.sub(u),b.sub(m),g.sub(m);let O=1/(b.x*g.y-g.x*b.y);isFinite(O)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-b.y).multiplyScalar(O),v.copy(f).multiplyScalar(b.x).addScaledVector(d,-g.x).multiplyScalar(O),l[M].add(p),l[D].add(p),l[N].add(p),h[M].add(v),h[D].add(v),h[N].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let M=0,D=_.length;M<D;++M){let N=_[M],O=N.start,L=N.count;for(let F=O,k=O+L;F<k;F+=3)x(n[F+0],n[F+1],n[F+2])}let E=new R,w=new R,T=new R,A=new R;function y(M){T.fromArray(r,M*3),A.copy(T);let D=l[M];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),w.crossVectors(A,D);let O=w.dot(h[M])<0?-1:1;c[M*4]=E.x,c[M*4+1]=E.y,c[M*4+2]=E.z,c[M*4+3]=O}for(let M=0,D=_.length;M<D;++M){let N=_[M],O=N.start,L=N.count;for(let F=O,k=O+L;F<k;F+=3)y(n[F+0]),y(n[F+1]),y(n[F+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_u=new Ve,Vi=new $i,ca=new cn,Mu=new R,vs=new R,ys=new R,_s=new R,rc=new R,la=new R,ha=new Ce,ua=new Ce,da=new Ce,Eu=new R,wu=new R,Tu=new R,fa=new R,pa=new R,Me=class extends pt{constructor(e=new at,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(rc.fromBufferAttribute(u,e),a?la.addScaledVector(rc,h):la.addScaledVector(rc.sub(t),h))}t.add(la)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(ca.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ca,Mu)===null||Vi.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=x;_<E;_+=3){let w=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=ma(this,p,e,n,l,h,u,w,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=ma(this,a,e,n,l,h,u,v,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=x;_<E;_+=3){let w=_,T=_+1,A=_+2;s=ma(this,p,e,n,l,h,u,w,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=g,x=g+1,_=g+2;s=ma(this,a,e,n,l,h,u,v,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Mm(i,e,t,n,s,r,a,o){let c;if(e.side===Nt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Gn,o),c===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pa);return l<t.near||l>t.far?null:{distance:l,point:pa.clone(),object:i}}function ma(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,vs),i.getVertexPosition(c,ys),i.getVertexPosition(l,_s);let h=Mm(i,e,t,n,vs,ys,_s,fa);if(h){s&&(ha.fromBufferAttribute(s,o),ua.fromBufferAttribute(s,c),da.fromBufferAttribute(s,l),h.uv=ji.getInterpolation(fa,vs,ys,_s,ha,ua,da,new Ce)),r&&(ha.fromBufferAttribute(r,o),ua.fromBufferAttribute(r,c),da.fromBufferAttribute(r,l),h.uv1=ji.getInterpolation(fa,vs,ys,_s,ha,ua,da,new Ce),h.uv2=h.uv1),a&&(Eu.fromBufferAttribute(a,o),wu.fromBufferAttribute(a,c),Tu.fromBufferAttribute(a,l),h.normal=ji.getInterpolation(fa,vs,ys,_s,Eu,wu,Tu,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new R,materialIndex:0};ji.getNormal(vs,ys,_s,u.normal),h.face=u}return h}var ln=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function m(b,g,p,v,x,_,E,w,T,A,y){let M=_/T,D=E/A,N=_/2,O=E/2,L=w/2,F=T+1,k=A+1,Y=0,W=0,B=new R;for(let $=0;$<k;$++){let X=$*D-O;for(let fe=0;fe<F;fe++){let z=fe*M-N;B[b]=z*v,B[g]=X*x,B[p]=L,l.push(B.x,B.y,B.z),B[b]=0,B[g]=0,B[p]=w>0?1:-1,h.push(B.x,B.y,B.z),u.push(fe/T),u.push(1-$/A),Y+=1}}for(let $=0;$<A;$++)for(let X=0;X<T;X++){let fe=d+X+F*$,z=d+X+F*($+1),K=d+(X+1)+F*($+1),ce=d+(X+1)+F*$;c.push(fe,z,ce),c.push(z,K,ce),W+=6}o.addGroup(f,W,y),f+=W,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Em(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dd(i){return i.getRenderTarget()===null?i.outputColorSpace:ft.workingColorSpace}var lo={clone:zs,merge:an},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ga=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mt=class extends Ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Es=1,Pc=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mt(Ms,Es,e,t);s.layers=this.layers,this.add(s);let r=new Mt(Ms,Es,e,t);r.layers=this.layers,this.add(r);let a=new Mt(Ms,Es,e,t);a.layers=this.layers,this.add(a);let o=new Mt(Ms,Es,e,t);o.layers=this.layers,this.add(o);let c=new Mt(Ms,Es,e,t);c.layers=this.layers,this.add(c);let l=new Mt(Ms,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wa=class extends Xt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lc=class extends St{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(_r("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ji?Ye:_n),this.texture=new Wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:zn});r.uniforms.tEquirect.value=t;let a=new Me(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=Kt),new Pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ac=new R,Sm=new R,Am=new rt,on=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ac.subVectors(n,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Am.getNormalMatrix(e),s=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new cn,ga=new R,Rr=class{constructor(e=new on,t=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],b=s[10],g=s[11],p=s[12],v=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+a,d+h,g+m,_+v).normalize(),n[3].setComponents(c-a,d-h,g-m,_-v).normalize(),n[4].setComponents(c-o,d-u,g-b,_-x).normalize(),t===ii)n[5].setComponents(c+o,d+u,g+b,_+x).normalize();else if(t===Fa)n[5].setComponents(o,u,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Id(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rm(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,d),l.onUploadCallback();let b;if(u instanceof Float32Array)b=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)b=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else b=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)b=i.SHORT;else if(u instanceof Uint32Array)b=i.UNSIGNED_INT;else if(u instanceof Int32Array)b=i.INT;else if(u instanceof Int8Array)b=i.BYTE;else if(u instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:b,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,m=h.updateRanges;if(i.bindBuffer(u,l),f.count===-1&&m.length===0&&i.bufferSubData(u,0,d),m.length!==0){for(let b=0,g=m.length;b<g;b++){let p=m[b];t?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Bt=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let x=0;x<l;x++){let _=x*u-r;m.push(_,-v,0),b.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let x=v+l*p,_=v+l*(p+1),E=v+1+l*(p+1),w=v+1+l*p;f.push(x,_,w),f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Qm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,f0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,W0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,X0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Y0=`#define NORMAL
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
}`,K0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J0=`#define PHONG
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
}`,Z0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Q0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,eb=`#define TOON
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
}`,tb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nb=`uniform float size;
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
}`,ib=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,rb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ab=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,ob=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tt={alphahash_fragment:Cm,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Im,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Hm,begin_vertex:Bm,beginnormal_vertex:km,bsdfs:zm,iridescence_fragment:Vm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:jm,color_fragment:Ym,color_pars_fragment:Km,color_pars_vertex:Jm,color_vertex:Zm,common:Qm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_fragment:bg,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:_g,lights_toon_fragment:Eg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Sg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:Hg,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:qg,normal_fragment_begin:Xg,normal_fragment_maps:jg,normal_pars_fragment:Yg,normal_pars_vertex:Kg,normal_vertex:Jg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:b0,specularmap_fragment:x0,specularmap_pars_fragment:v0,tonemapping_fragment:y0,tonemapping_pars_fragment:_0,transmission_fragment:M0,transmission_pars_fragment:E0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:S0,worldpos_vertex:A0,background_vert:R0,background_frag:C0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:I0,depth_vert:U0,depth_frag:N0,distanceRGBA_vert:F0,distanceRGBA_frag:O0,equirect_vert:H0,equirect_frag:B0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:V0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:q0,meshmatcap_vert:X0,meshmatcap_frag:j0,meshnormal_vert:Y0,meshnormal_frag:K0,meshphong_vert:J0,meshphong_frag:Z0,meshphysical_vert:Q0,meshphysical_frag:$0,meshtoon_vert:eb,meshtoon_frag:tb,points_vert:nb,points_frag:ib,shadow_vert:sb,shadow_frag:rb,sprite_vert:ab,sprite_frag:ob},Ie={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Bn={basic:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new j(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:an([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:an([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new j(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:an([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:an([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:an([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:an([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:an([Ie.common,Ie.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:an([Ie.lights,Ie.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Bn.physical={uniforms:an([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ba={r:0,b:0,g:0};function cb(i,e,t,n,s,r,a){let o=new j(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(g,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?b(o,c):x&&x.isColor&&(b(x,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ro)?(h===void 0&&(h=new Me(new ln(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:zs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ft.getTransfer(x.colorSpace)!==_t,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new Bt(2,2),new mt({name:"BackgroundMaterial",uniforms:zs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function b(g,p){g.getRGB(ba,Dd(i)),n.buffers.color.setClear(ba.r,ba.g,ba.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),c=p,b(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,b(o,c)},render:m}}function lb(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=g(null),l=c,h=!1;function u(L,F,k,Y,W){let B=!1;if(a){let $=b(Y,k,F);l!==$&&(l=$,f(l.object)),B=p(L,Y,k,W),B&&v(L,Y,k,W)}else{let $=F.wireframe===!0;(l.geometry!==Y.id||l.program!==k.id||l.wireframe!==$)&&(l.geometry=Y.id,l.program=k.id,l.wireframe=$,B=!0)}W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,A(L,F,k,Y),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function m(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function b(L,F,k){let Y=k.wireframe===!0,W=o[L.id];W===void 0&&(W={},o[L.id]=W);let B=W[F.id];B===void 0&&(B={},W[F.id]=B);let $=B[Y];return $===void 0&&($=g(d()),B[Y]=$),$}function g(L){let F=[],k=[],Y=[];for(let W=0;W<s;W++)F[W]=0,k[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:Y,object:L,attributes:{},index:null}}function p(L,F,k,Y){let W=l.attributes,B=F.attributes,$=0,X=k.getAttributes();for(let fe in X)if(X[fe].location>=0){let K=W[fe],ce=B[fe];if(ce===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;$++}return l.attributesNum!==$||l.index!==Y}function v(L,F,k,Y){let W={},B=F.attributes,$=0,X=k.getAttributes();for(let fe in X)if(X[fe].location>=0){let K=B[fe];K===void 0&&(fe==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),fe==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),W[fe]=ce,$++}l.attributes=W,l.attributesNum=$,l.index=Y}function x(){let L=l.newAttributes;for(let F=0,k=L.length;F<k;F++)L[F]=0}function _(L){E(L,0)}function E(L,F){let k=l.newAttributes,Y=l.enabledAttributes,W=l.attributeDivisors;k[L]=1,Y[L]===0&&(i.enableVertexAttribArray(L),Y[L]=1),W[L]!==F&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,F),W[L]=F)}function w(){let L=l.newAttributes,F=l.enabledAttributes;for(let k=0,Y=F.length;k<Y;k++)F[k]!==L[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function T(L,F,k,Y,W,B,$){$===!0?i.vertexAttribIPointer(L,F,k,W,B):i.vertexAttribPointer(L,F,k,Y,W,B)}function A(L,F,k,Y){if(n.isWebGL2===!1&&(L.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let W=Y.attributes,B=k.getAttributes(),$=F.defaultAttributeValues;for(let X in B){let fe=B[X];if(fe.location>=0){let z=W[X];if(z===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),z!==void 0){let K=z.normalized,ce=z.itemSize,le=t.get(z);if(le===void 0)continue;let Q=le.buffer,ge=le.type,ve=le.bytesPerElement,Ee=n.isWebGL2===!0&&(ge===i.INT||ge===i.UNSIGNED_INT||z.gpuType===xd);if(z.isInterleavedBufferAttribute){let J=z.data,U=J.stride,Te=z.offset;if(J.isInstancedInterleavedBuffer){for(let he=0;he<fe.locationSize;he++)E(fe.location+he,J.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<fe.locationSize;he++)_(fe.location+he);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let he=0;he<fe.locationSize;he++)T(fe.location+he,ce/fe.locationSize,ge,K,U*ve,(Te+ce/fe.locationSize*he)*ve,Ee)}else{if(z.isInstancedBufferAttribute){for(let J=0;J<fe.locationSize;J++)E(fe.location+J,z.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let J=0;J<fe.locationSize;J++)_(fe.location+J);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let J=0;J<fe.locationSize;J++)T(fe.location+J,ce/fe.locationSize,ge,K,ce*ve,ce/fe.locationSize*J*ve,Ee)}}else if($!==void 0){let K=$[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(fe.location,K);break;case 3:i.vertexAttrib3fv(fe.location,K);break;case 4:i.vertexAttrib4fv(fe.location,K);break;default:i.vertexAttrib1fv(fe.location,K)}}}}w()}function y(){N();for(let L in o){let F=o[L];for(let k in F){let Y=F[k];for(let W in Y)m(Y[W].object),delete Y[W];delete F[k]}delete o[L]}}function M(L){if(o[L.id]===void 0)return;let F=o[L.id];for(let k in F){let Y=F[k];for(let W in Y)m(Y[W].object),delete Y[W];delete F[k]}delete o[L.id]}function D(L){for(let F in o){let k=o[F];if(k[L.id]===void 0)continue;let Y=k[L.id];for(let W in Y)m(Y[W].object),delete Y[W];delete k[L.id]}}function N(){O(),h=!0,l!==c&&(l=c,f(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:O,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:_,disableUnusedAttributes:w}}function hb(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,m;if(s)f=i,m="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,u,d),t.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d;m++)this.render(h[m],u[m]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let m=0;for(let b=0;b<d;b++)m+=u[b];t.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function ub(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,_=a||e.has("OES_texture_float"),E=x&&_,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:m,maxAttributes:b,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:E,maxSamples:w}}function db(i){let e=this,t=null,n=0,s=!1,r=!1,a=new on,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,x=v*4,_=p.clippingState||null;c.value=_,_=h(m,d,x,f);for(let E=0;E!==x;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==b;++x,_+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function fb(i){let e=new WeakMap;function t(a,o){return o===Ec?a.mapping=Fs:o===wc&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ec||o===wc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Lc(c.height/2);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Mn=class extends Ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,Su=[.125,.215,.35,.446,.526,.582],Xi=20,oc=new Mn,Au=new j,cc=null,lc=0,hc=0,Wi=(1+Math.sqrt(5))/2,ws=1/Wi,Ru=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Wi,ws),new R(0,Wi,-ws),new R(ws,0,Wi),new R(-ws,0,Wi),new R(Wi,ws,0),new R(-Wi,ws,0)],qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,lc,hc),e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:In,format:yn,colorSpace:Ot,depthBuffer:!1},s=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pb(r)),this._blurMaterial=mb(r,e,t)}return s}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,s){let o=new Mt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Au),h.toneMapping=Ei,h.autoClear=!1;let f=new dt({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),m=new Me(new ln,f),b=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,b=!0):(f.color.copy(Au),b=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;xa(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),b&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;xa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ru[(s-1)%Ru.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):Xi;g>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xi}`);let p=[],v=0;for(let T=0;T<Xi;++T){let A=T/b,y=Math.exp(-A*A/2);p.push(y),T===0?v+=y:T<g&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;let _=this._sizeLods[s],E=3*_*(s>x-Ds?s-x+Ds:0),w=4*(this._cubeSize-_);xa(t,E,w,3*_,2*_),c.setRenderTarget(t),c.render(u,oc)}};function pb(i){let e=[],t=[],n=[],s=i,r=i-Ds+1+Su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ds?c=Su[a-i+Ds-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,v=new Float32Array(b*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,A=w>2?0:-1,y=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(y,b*m*w),x.set(d,g*m*w);let M=[w,w,w,w,w,w];_.set(M,p*m*w)}let E=new at;E.setAttribute("position",new it(v,b)),E.setAttribute("uv",new it(x,g)),E.setAttribute("faceIndex",new it(_,p)),e.push(E),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(i,e,t){let n=new St(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mb(i,e,t){let n=new Float32Array(Xi),s=new R(0,1,0);return new mt({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Pu(){return new mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Lu(){return new mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function _l(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ec||c===wc,h=c===Fs||c===Os;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new qa(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new qa(i));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function bb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xb(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let b=d.morphAttributes[m];for(let g=0,p=b.length;g<p;g++)e.remove(b[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let b=f[m];for(let g=0,p=b.length;g<p;g++)e.update(b[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let v=f.array;b=f.version;for(let x=0,_=v.length;x<_;x+=3){let E=v[x+0],w=v[x+1],T=v[x+2];d.push(E,w,w,T,T,E)}}else if(m!==void 0){let v=m.array;b=m.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let E=x+0,w=x+1,T=x+2;d.push(E,w,w,T,T,E)}}else return;let g=new(Pd(d)?Va:za)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function vb(i,e,t,n){let s=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,m){i.drawElements(r,m,o,f*c),t.update(m,r,1)}function u(f,m,b){if(b===0)return;let g,p;if(s)g=i,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,f*c,b),t.update(m,r,b)}function d(f,m,b){if(b===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<b;p++)this.render(f[p]/c,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,f,0,b);let p=0;for(let v=0;v<b;v++)p+=m[v];t.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function yb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _b(i,e){return i[0]-e[0]}function Mb(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Eb(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new ct,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,b=r.get(h);if(b===void 0||b.count!==m){let L=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",L)};b!==void 0&&b.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],A=0;v===!0&&(A=1),x===!0&&(A=2),_===!0&&(A=3);let y=h.attributes.position.count*A,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let D=new Float32Array(y*M*4*m),N=new ka(D,y,M,m);N.type=ni,N.needsUpdate=!0;let O=A*4;for(let F=0;F<m;F++){let k=E[F],Y=w[F],W=T[F],B=y*M*4*F;for(let $=0;$<k.count;$++){let X=$*O;v===!0&&(a.fromBufferAttribute(k,$),D[B+X+0]=a.x,D[B+X+1]=a.y,D[B+X+2]=a.z,D[B+X+3]=0),x===!0&&(a.fromBufferAttribute(Y,$),D[B+X+4]=a.x,D[B+X+5]=a.y,D[B+X+6]=a.z,D[B+X+7]=0),_===!0&&(a.fromBufferAttribute(W,$),D[B+X+8]=a.x,D[B+X+9]=a.y,D[B+X+10]=a.z,D[B+X+11]=W.itemSize===4?a.w:1)}}b={count:m,texture:N,size:new Ce(y,M)},r.set(h,b),h.addEventListener("dispose",L)}let g=0;for(let v=0;v<d.length;v++)g+=d[v];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",b.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",b.size)}else{let f=d===void 0?0:d.length,m=n[h.id];if(m===void 0||m.length!==f){m=[];for(let x=0;x<f;x++)m[x]=[x,0];n[h.id]=m}for(let x=0;x<f;x++){let _=m[x];_[0]=x,_[1]=d[x]}m.sort(Mb);for(let x=0;x<8;x++)x<f&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(_b);let b=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let _=o[x],E=_[0],w=_[1];E!==Number.MAX_SAFE_INTEGER&&w?(b&&h.getAttribute("morphTarget"+x)!==b[E]&&h.setAttribute("morphTarget"+x,b[E]),g&&h.getAttribute("morphNormal"+x)!==g[E]&&h.setAttribute("morphNormal"+x,g[E]),s[x]=w,p+=w):(b&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),g&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function wb(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Vs=class extends Xt{constructor(e,t,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=yi),n===void 0&&h===Hs&&(n=Yi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Lt,this.minFilter=c!==void 0?c:Lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ud=new Xt,Nd=new Vs(1,1);Nd.compareFunction=Cd;var Fd=new ka,Od=new Cc,Hd=new Wa,Du=[],Iu=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),zt(t,n)}}function Pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),zt(t,n)}}function Lb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),zt(t,n)}}function Db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Fb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Nd:Ud;t.setTexture2D(e||r,s)}function zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Od,s)}function Vb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hd,s)}function Gb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fd,s)}function Wb(i){switch(i){case 5126:return Tb;case 35664:return Sb;case 35665:return Ab;case 35666:return Rb;case 35674:return Cb;case 35675:return Pb;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Ib;case 35668:case 35672:return Ub;case 35669:case 35673:return Nb;case 5125:return Fb;case 36294:return Ob;case 36295:return Hb;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Gb}}function qb(i,e){i.uniform1fv(this.addr,e)}function Xb(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function jb(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Yb(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Kb(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jb(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zb(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qb(i,e){i.uniform1iv(this.addr,e)}function $b(i,e){i.uniform2iv(this.addr,e)}function ex(i,e){i.uniform3iv(this.addr,e)}function tx(i,e){i.uniform4iv(this.addr,e)}function nx(i,e){i.uniform1uiv(this.addr,e)}function ix(i,e){i.uniform2uiv(this.addr,e)}function sx(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function ax(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ud,r[a])}function ox(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Od,r[a])}function cx(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Hd,r[a])}function lx(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fd,r[a])}function hx(i){switch(i){case 5126:return qb;case 35664:return Xb;case 35665:return jb;case 35666:return Yb;case 35674:return Kb;case 35675:return Jb;case 35676:return Zb;case 5124:case 35670:return Qb;case 35667:case 35671:return $b;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return lx}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wb(t.type)}},Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hx(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function Ou(i,e){i.seq.push(e),i.map[e.id]=e}function ux(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ou(t,l===void 0?new Dc(o,i,e):new Ic(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Uc(o),Ou(t,u)),t=u}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ux(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dx=37297,fx=0;function px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function mx(i){let e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(i),n;switch(e===t?n="":e===Ua&&t===Ia?n="LinearDisplayP3ToLinearSRGB":e===Ia&&t===Ua&&(n="LinearSRGBToLinearDisplayP3"),i){case Ot:case co:return[n,"LinearTransferOETF"];case Ye:case vl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+px(i.getShaderSource(e),a)}else return s}function gx(i,e){let t=mx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bx(i,e){let t;switch(e){case yp:t="Linear";break;case _p:t="Reinhard";break;case Mp:t="OptimizedCineon";break;case Ep:t="ACESFilmic";break;case Tp:t="AgX";break;case wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function xx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Is).join(`
`)}function vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Is).join(`
`)}function yx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Is(i){return i!==""}function ku(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(Mx,wx)}var Ex=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wx(i,e){let t=tt[e];if(t===void 0){let n=Ex.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(Tx,Sx)}function Sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ax(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===so?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Rx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function Px(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function Lx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Dx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ax(t),l=Rx(t),h=Cx(t),u=Px(t),d=Lx(t),f=t.isWebGL2?"":xx(t),m=vx(t),b=yx(r),g=s.createProgram(),p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Is).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Is).join(`
`),v.length>0&&(v+=`
`)):(p=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),v=[f,Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=Nc(a),a=ku(a,t),a=zu(a,t),o=Nc(o),o=ku(o,t),o=zu(o,t),a=Vu(a),o=Vu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+p+a,E=x+v+o,w=Hu(s,s.VERTEX_SHADER,_),T=Hu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,w),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(N){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g).trim(),L=s.getShaderInfoLog(w).trim(),F=s.getShaderInfoLog(T).trim(),k=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{let W=Bu(s,w,"vertex"),B=Bu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+W+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||F==="")&&(Y=!1);Y&&(N.diagnostics={runnable:k,programLog:O,vertexShader:{log:L,prefix:p},fragmentShader:{log:F,prefix:v}})}s.deleteShader(w),s.deleteShader(T),y=new Ns(s,g),M=_x(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,dx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Ix=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}};function Ux(i,e,t,n,s,r,a){let o=new Ar,c=new Fc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return y===0?"uv":`uv${y}`}function g(y,M,D,N,O){let L=N.fog,F=O.geometry,k=y.isMeshStandardMaterial?N.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),W=Y&&Y.mapping===ro?Y.image.height:null,B=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=$!==void 0?$.length:0,fe=0;F.morphAttributes.position!==void 0&&(fe=1),F.morphAttributes.normal!==void 0&&(fe=2),F.morphAttributes.color!==void 0&&(fe=3);let z,K,ce,le;if(B){let Ct=Bn[B];z=Ct.vertexShader,K=Ct.fragmentShader}else z=y.vertexShader,K=y.fragmentShader,c.update(y),ce=c.getVertexShaderID(y),le=c.getFragmentShaderID(y);let Q=i.getRenderTarget(),ge=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,Ee=!!y.map,J=!!y.matcap,U=!!Y,Te=!!y.aoMap,he=!!y.lightMap,Pe=!!y.bumpMap,ne=!!y.normalMap,De=!!y.displacementMap,we=!!y.emissiveMap,C=!!y.metalnessMap,S=!!y.roughnessMap,I=y.anisotropy>0,V=y.clearcoat>0,q=y.iridescence>0,re=y.sheen>0,be=y.transmission>0,ie=I&&!!y.anisotropyMap,Se=V&&!!y.clearcoatMap,Ne=V&&!!y.clearcoatNormalMap,Oe=V&&!!y.clearcoatRoughnessMap,ue=q&&!!y.iridescenceMap,pe=q&&!!y.iridescenceThicknessMap,xe=re&&!!y.sheenColorMap,de=re&&!!y.sheenRoughnessMap,me=!!y.specularMap,Ae=!!y.specularColorMap,Le=!!y.specularIntensityMap,He=be&&!!y.transmissionMap,ke=be&&!!y.thicknessMap,Ue=!!y.gradientMap,_e=!!y.alphaMap,H=y.alphaTest>0,oe=!!y.alphaHash,ae=!!y.extensions,Re=!!F.attributes.uv1,ye=!!F.attributes.uv2,Je=!!F.attributes.uv3,ht=Ei;return y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ht=i.toneMapping),{isWebGL2:h,shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:z,fragmentShader:K,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ve,instancing:ge,instancingColor:ge&&O.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ot,map:Ee,matcap:J,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:W,aoMap:Te,lightMap:he,bumpMap:Pe,normalMap:ne,displacementMap:d&&De,emissiveMap:we,normalMapObjectSpace:ne&&y.normalMapType===kp,normalMapTangentSpace:ne&&y.normalMapType===oo,metalnessMap:C,roughnessMap:S,anisotropy:I,anisotropyMap:ie,clearcoat:V,clearcoatMap:Se,clearcoatNormalMap:Ne,clearcoatRoughnessMap:Oe,iridescence:q,iridescenceMap:ue,iridescenceThicknessMap:pe,sheen:re,sheenColorMap:xe,sheenRoughnessMap:de,specularMap:me,specularColorMap:Ae,specularIntensityMap:Le,transmission:be,transmissionMap:He,thicknessMap:ke,gradientMap:Ue,opaque:y.transparent===!1&&y.blending===Mi,alphaMap:_e,alphaTest:H,alphaHash:oe,combine:y.combine,mapUv:Ee&&b(y.map.channel),aoMapUv:Te&&b(y.aoMap.channel),lightMapUv:he&&b(y.lightMap.channel),bumpMapUv:Pe&&b(y.bumpMap.channel),normalMapUv:ne&&b(y.normalMap.channel),displacementMapUv:De&&b(y.displacementMap.channel),emissiveMapUv:we&&b(y.emissiveMap.channel),metalnessMapUv:C&&b(y.metalnessMap.channel),roughnessMapUv:S&&b(y.roughnessMap.channel),anisotropyMapUv:ie&&b(y.anisotropyMap.channel),clearcoatMapUv:Se&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&b(y.sheenRoughnessMap.channel),specularMapUv:me&&b(y.specularMap.channel),specularColorMapUv:Ae&&b(y.specularColorMap.channel),specularIntensityMapUv:Le&&b(y.specularIntensityMap.channel),transmissionMapUv:He&&b(y.transmissionMap.channel),thicknessMapUv:ke&&b(y.thicknessMap.channel),alphaMapUv:_e&&b(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ne||I),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Re,vertexUv2s:ye,vertexUv3s:Je,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Ee||_e),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&ft.getTransfer(y.map.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qt,flipSided:y.side===Nt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ae&&y.extensions.derivatives===!0,extensionFragDepth:ae&&y.extensions.fragDepth===!0,extensionDrawBuffers:ae&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ae&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ae&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(v(M,y),x(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function _(y){let M=m[y.type],D;if(M){let N=Bn[M];D=lo.clone(N.uniforms)}else D=y.uniforms;return D}function E(y,M){let D;for(let N=0,O=l.length;N<O;N++){let L=l[N];if(L.cacheKey===M){D=L,++D.usedTimes;break}}return D===void 0&&(D=new Dx(i,M,y,r),l.push(D)),D}function w(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),y.destroy()}}function T(y){c.remove(y)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:A}}function Nx(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,b,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function o(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Fx),n.length>1&&n.sort(d||Wu),s.length>1&&s.sort(d||Wu)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ox(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qu,i.set(n,[a])):s>=r.length?(a=new qu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new j};break;case"SpotLight":t={position:new R,direction:new R,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kx=0;function zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i,e){let t=new Hx,n=Bx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,a=new Ve,o=new Ve;function c(h,u){let d=0,f=0,m=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let b=0,g=0,p=0,v=0,x=0,_=0,E=0,w=0,T=0,A=0,y=0;h.sort(zx);let M=u===!0?Math.PI:1;for(let N=0,O=h.length;N<O;N++){let L=h[N],F=L.color,k=L.intensity,Y=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=F.r*k*M,f+=F.g*k*M,m+=F.b*k*M;else if(L.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(L.sh.coefficients[B],k);y++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*M),L.castShadow){let $=L.shadow,X=n.get(L);X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,s.directionalShadow[b]=X,s.directionalShadowMap[b]=W,s.directionalShadowMatrix[b]=L.shadow.matrix,_++}s.directional[b]=B,b++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(F).multiplyScalar(k*M),B.distance=Y,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,s.spot[p]=B;let $=L.shadow;if(L.map&&(s.spotLightMap[T]=L.map,T++,$.updateMatrices(L),L.castShadow&&A++),s.spotLightMatrix[p]=$.matrix,L.castShadow){let X=n.get(L);X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,s.spotShadow[p]=X,s.spotShadowMap[p]=W,w++}p++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(F).multiplyScalar(k),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=B,v++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*M),B.distance=L.distance,B.decay=L.decay,L.castShadow){let $=L.shadow,X=n.get(L);X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,s.pointShadow[g]=X,s.pointShadowMap[g]=W,s.pointShadowMatrix[g]=L.shadow.matrix,E++}s.point[g]=B,g++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(k*M),B.groundColor.copy(L.groundColor).multiplyScalar(k*M),s.hemi[x]=B,x++}}v>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=m;let D=s.hash;(D.directionalLength!==b||D.pointLength!==g||D.spotLength!==p||D.rectAreaLength!==v||D.hemiLength!==x||D.numDirectionalShadows!==_||D.numPointShadows!==E||D.numSpotShadows!==w||D.numSpotMaps!==T||D.numLightProbes!==y)&&(s.directional.length=b,s.spot.length=p,s.rectArea.length=v,s.point.length=g,s.hemi.length=x,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=w+T-A,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=y,D.directionalLength=b,D.pointLength=g,D.spotLength=p,D.rectAreaLength=v,D.hemiLength=x,D.numDirectionalShadows=_,D.numPointShadows=E,D.numSpotShadows=w,D.numSpotMaps=T,D.numLightProbes=y,s.version=kx++)}function l(h,u){let d=0,f=0,m=0,b=0,g=0,p=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let _=h[v];if(_.isDirectionalLight){let E=s.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=s.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=s.rectArea[b];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),a.copy(_.matrixWorld),a.premultiply(p),o.extractRotation(a),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(_.isPointLight){let E=s.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=s.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:c,setupView:l,state:s}}function Xu(i,e){let t=new Vx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Gx(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Xu(i,e),t.set(r,[c])):a>=o.length?(c=new Xu(i,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var Hc=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xx(i,e,t){let n=new Rr,s=new Ce,r=new Ce,a=new ct,o=new Hc({depthPacking:Bp}),c=new Bc,l={},h=t.maxTextureSize,u={[Gn]:Nt,[Nt]:Gn,[qt]:qt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Wx,fragmentShader:qx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Me(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let p=this.type;this.render=function(w,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(zn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==ei&&this.type===ei,L=p===ei&&this.type!==ei;for(let F=0,k=w.length;F<k;F++){let Y=w[F],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let B=W.getFrameExtents();if(s.multiply(B),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,W.mapSize.y=r.y)),W.map===null||O===!0||L===!0){let X=this.type!==ei?{minFilter:Lt,magFilter:Lt}:{};W.map!==null&&W.map.dispose(),W.map=new St(s.x,s.y,X),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let $=W.getViewportCount();for(let X=0;X<$;X++){let fe=W.getViewport(X);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),N.viewport(a),W.updateMatrices(Y,X),n=W.getFrustum(),_(T,A,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ei&&v(W,A),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,D)};function v(w,T){let A=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new St(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,A,f,b,null)}function x(w,T,A,y){let M=null,D=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=A.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=M.uuid,O=T.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let F=L[O];F===void 0&&(F=M.clone(),L[O]=F,T.addEventListener("dispose",E)),M=F}if(M.visible=T.visible,M.wireframe=T.wireframe,y===ei?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=A}return M}function _(w,T,A,y,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let O=e.update(w),L=w.material;if(Array.isArray(L)){let F=O.groups;for(let k=0,Y=F.length;k<Y;k++){let W=F[k],B=L[W.materialIndex];if(B&&B.visible){let $=x(w,B,y,M);w.onBeforeShadow(i,w,T,A,O,$,W),i.renderBufferDirect(A,null,O,$,w,W),w.onAfterShadow(i,w,T,A,O,$,W)}}}else if(L.visible){let F=x(w,L,y,M);w.onBeforeShadow(i,w,T,A,O,F,null),i.renderBufferDirect(A,null,O,F,w,null),w.onAfterShadow(i,w,T,A,O,F,null)}}let N=w.children;for(let O=0,L=N.length;O<L;O++)_(N[O],T,A,y,M)}function E(w){w.target.removeEventListener("dispose",E);for(let A in l){let y=l[A],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function jx(i,e,t){let n=t.isWebGL2;function s(){let H=!1,oe=new ct,ae=null,Re=new ct(0,0,0,0);return{setMask:function(ye){ae!==ye&&!H&&(i.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){H=ye},setClear:function(ye,Je,ht,et,Ct){Ct===!0&&(ye*=et,Je*=et,ht*=et),oe.set(ye,Je,ht,et),Re.equals(oe)===!1&&(i.clearColor(ye,Je,ht,et),Re.copy(oe))},reset:function(){H=!1,ae=null,Re.set(-1,0,0,0)}}}function r(){let H=!1,oe=null,ae=null,Re=null;return{setTest:function(ye){ye?ve(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ye){oe!==ye&&!H&&(i.depthMask(ye),oe=ye)},setFunc:function(ye){if(ae!==ye){switch(ye){case up:i.depthFunc(i.NEVER);break;case dp:i.depthFunc(i.ALWAYS);break;case fp:i.depthFunc(i.LESS);break;case Ca:i.depthFunc(i.LEQUAL);break;case pp:i.depthFunc(i.EQUAL);break;case mp:i.depthFunc(i.GEQUAL);break;case gp:i.depthFunc(i.GREATER);break;case bp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ye}},setLocked:function(ye){H=ye},setClear:function(ye){Re!==ye&&(i.clearDepth(ye),Re=ye)},reset:function(){H=!1,oe=null,ae=null,Re=null}}}function a(){let H=!1,oe=null,ae=null,Re=null,ye=null,Je=null,ht=null,et=null,Ct=null;return{setTest:function(ut){H||(ut?ve(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ut){oe!==ut&&!H&&(i.stencilMask(ut),oe=ut)},setFunc:function(ut,sn,Hn){(ae!==ut||Re!==sn||ye!==Hn)&&(i.stencilFunc(ut,sn,Hn),ae=ut,Re=sn,ye=Hn)},setOp:function(ut,sn,Hn){(Je!==ut||ht!==sn||et!==Hn)&&(i.stencilOp(ut,sn,Hn),Je=ut,ht=sn,et=Hn)},setLocked:function(ut){H=ut},setClear:function(ut){Ct!==ut&&(i.clearStencil(ut),Ct=ut)},reset:function(){H=!1,oe=null,ae=null,Re=null,ye=null,Je=null,ht=null,et=null,Ct=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},m=new WeakMap,b=[],g=null,p=!1,v=null,x=null,_=null,E=null,w=null,T=null,A=null,y=new j(0,0,0),M=0,D=!1,N=null,O=null,L=null,F=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,B=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),W=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=B>=2);let X=null,fe={},z=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ce=new ct().fromArray(z),le=new ct().fromArray(K);function Q(H,oe,ae,Re){let ye=new Uint8Array(4),Je=i.createTexture();i.bindTexture(H,Je),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<ae;ht++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(oe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(oe+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Je}let ge={};ge[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ge[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ve(i.DEPTH_TEST),c.setFunc(Ca),we(!1),C(Lh),ve(i.CULL_FACE),ne(zn);function ve(H){d[H]!==!0&&(i.enable(H),d[H]=!0)}function Ee(H){d[H]!==!1&&(i.disable(H),d[H]=!1)}function J(H,oe){return f[H]!==oe?(i.bindFramebuffer(H,oe),f[H]=oe,n&&(H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=oe),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=oe)),!0):!1}function U(H,oe){let ae=b,Re=!1;if(H)if(ae=m.get(oe),ae===void 0&&(ae=[],m.set(oe,ae)),H.isWebGLMultipleRenderTargets){let ye=H.texture;if(ae.length!==ye.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Je=0,ht=ye.length;Je<ht;Je++)ae[Je]=i.COLOR_ATTACHMENT0+Je;ae.length=ye.length,Re=!0}}else ae[0]!==i.COLOR_ATTACHMENT0&&(ae[0]=i.COLOR_ATTACHMENT0,Re=!0);else ae[0]!==i.BACK&&(ae[0]=i.BACK,Re=!0);Re&&(t.isWebGL2?i.drawBuffers(ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ae))}function Te(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let he={[qi]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};if(n)he[Uh]=i.MIN,he[Nh]=i.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(he[Uh]=H.MIN_EXT,he[Nh]=H.MAX_EXT)}let Pe={[fl]:i.ZERO,[ep]:i.ONE,[tp]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[pl]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(H,oe,ae,Re,ye,Je,ht,et,Ct,ut){if(H===zn){p===!0&&(Ee(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),H!==dl){if(H!==v||ut!==D){if((x!==qi||w!==qi)&&(i.blendEquation(i.FUNC_ADD),x=qi,w=qi),ut)switch(H){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,E=null,T=null,A=null,y.set(0,0,0),M=0,v=H,D=ut}return}ye=ye||oe,Je=Je||ae,ht=ht||Re,(oe!==x||ye!==w)&&(i.blendEquationSeparate(he[oe],he[ye]),x=oe,w=ye),(ae!==_||Re!==E||Je!==T||ht!==A)&&(i.blendFuncSeparate(Pe[ae],Pe[Re],Pe[Je],Pe[ht]),_=ae,E=Re,T=Je,A=ht),(et.equals(y)===!1||Ct!==M)&&(i.blendColor(et.r,et.g,et.b,Ct),y.copy(et),M=Ct),v=H,D=!1}function De(H,oe){H.side===qt?Ee(i.CULL_FACE):ve(i.CULL_FACE);let ae=H.side===Nt;oe&&(ae=!ae),we(ae),H.blending===Mi&&H.transparent===!1?ne(zn):ne(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),o.setMask(H.colorWrite);let Re=H.stencilWrite;l.setTest(Re),Re&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),I(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(H){N!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),N=H)}function C(H){H!==Kf?(ve(i.CULL_FACE),H!==O&&(H===Lh?i.cullFace(i.BACK):H===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),O=H}function S(H){H!==L&&(W&&i.lineWidth(H),L=H)}function I(H,oe,ae){H?(ve(i.POLYGON_OFFSET_FILL),(F!==oe||k!==ae)&&(i.polygonOffset(oe,ae),F=oe,k=ae)):Ee(i.POLYGON_OFFSET_FILL)}function V(H){H?ve(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function q(H){H===void 0&&(H=i.TEXTURE0+Y-1),X!==H&&(i.activeTexture(H),X=H)}function re(H,oe,ae){ae===void 0&&(X===null?ae=i.TEXTURE0+Y-1:ae=X);let Re=fe[ae];Re===void 0&&(Re={type:void 0,texture:void 0},fe[ae]=Re),(Re.type!==H||Re.texture!==oe)&&(X!==ae&&(i.activeTexture(ae),X=ae),i.bindTexture(H,oe||ge[H]),Re.type=H,Re.texture=oe)}function be(){let H=fe[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(H){ce.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ce.copy(H))}function He(H){le.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),le.copy(H))}function ke(H,oe){let ae=u.get(oe);ae===void 0&&(ae=new WeakMap,u.set(oe,ae));let Re=ae.get(H);Re===void 0&&(Re=i.getUniformBlockIndex(oe,H.name),ae.set(H,Re))}function Ue(H,oe){let Re=u.get(oe).get(H);h.get(oe)!==Re&&(i.uniformBlockBinding(oe,Re,H.__bindingPointIndex),h.set(oe,Re))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},X=null,fe={},f={},m=new WeakMap,b=[],g=null,p=!1,v=null,x=null,_=null,E=null,w=null,T=null,A=null,y=new j(0,0,0),M=0,D=!1,N=null,O=null,L=null,F=null,k=null,ce.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:ve,disable:Ee,bindFramebuffer:J,drawBuffers:U,useProgram:Te,setBlending:ne,setMaterial:De,setFlipSided:we,setCullFace:C,setLineWidth:S,setPolygonOffset:I,setScissorTest:V,activeTexture:q,bindTexture:re,unbindTexture:be,compressedTexImage2D:ie,compressedTexImage3D:Se,texImage2D:me,texImage3D:Ae,updateUBOMapping:ke,uniformBlockBinding:Ue,texStorage2D:xe,texStorage3D:de,texSubImage2D:Ne,texSubImage3D:Oe,compressedTexSubImage2D:ue,compressedTexSubImage3D:pe,scissor:Le,viewport:He,reset:_e}}function Yx(i,e,t,n,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return f?new OffscreenCanvas(C,S):Sr("canvas")}function b(C,S,I,V){let q=1;if((C.width>V||C.height>V)&&(q=V/Math.max(C.width,C.height)),q<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let re=S?Oa:Math.floor,be=re(q*C.width),ie=re(q*C.height);u===void 0&&(u=m(be,ie));let Se=I?m(be,ie):u;return Se.width=be,Se.height=ie,Se.getContext("2d").drawImage(C,0,0,be,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+be+"x"+ie+")."),Se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function g(C){return Ac(C.width)&&Ac(C.height)}function p(C){return o?!1:C.wrapS!==gn||C.wrapT!==gn||C.minFilter!==Lt&&C.minFilter!==Kt}function v(C,S){return C.generateMipmaps&&S&&C.minFilter!==Lt&&C.minFilter!==Kt}function x(C){i.generateMipmap(C)}function _(C,S,I,V,q=!1){if(o===!1)return S;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re=S;if(S===i.RED&&(I===i.FLOAT&&(re=i.R32F),I===i.HALF_FLOAT&&(re=i.R16F),I===i.UNSIGNED_BYTE&&(re=i.R8)),S===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(re=i.R8UI),I===i.UNSIGNED_SHORT&&(re=i.R16UI),I===i.UNSIGNED_INT&&(re=i.R32UI),I===i.BYTE&&(re=i.R8I),I===i.SHORT&&(re=i.R16I),I===i.INT&&(re=i.R32I)),S===i.RG&&(I===i.FLOAT&&(re=i.RG32F),I===i.HALF_FLOAT&&(re=i.RG16F),I===i.UNSIGNED_BYTE&&(re=i.RG8)),S===i.RGBA){let be=q?Da:ft.getTransfer(V);I===i.FLOAT&&(re=i.RGBA32F),I===i.HALF_FLOAT&&(re=i.RGBA16F),I===i.UNSIGNED_BYTE&&(re=be===_t?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function E(C,S,I){return v(C,I)===!0||C.isFramebufferTexture&&C.minFilter!==Lt&&C.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){return C===Lt||C===Pa||C===xr?i.NEAREST:i.LINEAR}function T(C){let S=C.target;S.removeEventListener("dispose",T),y(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),D(S)}function y(C){let S=n.get(C);if(S.__webglInit===void 0)return;let I=C.source,V=d.get(I);if(V){let q=V[S.__cacheKey];q.usedTimes--,q.usedTimes===0&&M(C),Object.keys(V).length===0&&d.delete(I)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let I=C.source,V=d.get(I);delete V[S.__cacheKey],a.memory.textures--}function D(C){let S=C.texture,I=n.get(C),V=n.get(S);if(V.__webglTexture!==void 0&&(i.deleteTexture(V.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(I.__webglFramebuffer[q]))for(let re=0;re<I.__webglFramebuffer[q].length;re++)i.deleteFramebuffer(I.__webglFramebuffer[q][re]);else i.deleteFramebuffer(I.__webglFramebuffer[q]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[q])}else{if(Array.isArray(I.__webglFramebuffer))for(let q=0;q<I.__webglFramebuffer.length;q++)i.deleteFramebuffer(I.__webglFramebuffer[q]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let q=0;q<I.__webglColorRenderbuffer.length;q++)I.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[q]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let q=0,re=S.length;q<re;q++){let be=n.get(S[q]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(S[q])}n.remove(S),n.remove(C)}let N=0;function O(){N=0}function L(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function F(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function k(C,S){let I=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.version>0&&I.__version!==C.version){let V=C.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(I,C,S);return}}t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+S)}function Y(C,S){let I=n.get(C);if(C.version>0&&I.__version!==C.version){ce(I,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+S)}function W(C,S){let I=n.get(C);if(C.version>0&&I.__version!==C.version){ce(I,C,S);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+S)}function B(C,S){let I=n.get(C);if(C.version>0&&I.__version!==C.version){le(I,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+S)}let $={[Zi]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[Tr]:i.MIRRORED_REPEAT},X={[Lt]:i.NEAREST,[Pa]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},fe={[zp]:i.NEVER,[jp]:i.ALWAYS,[Vp]:i.LESS,[Cd]:i.LEQUAL,[Gp]:i.EQUAL,[Xp]:i.GEQUAL,[Wp]:i.GREATER,[qp]:i.NOTEQUAL};function z(C,S,I){if(I?(i.texParameteri(C,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,X[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,X[S.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==gn||S.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,w(S.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==Lt&&S.minFilter!==Kt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Lt||S.minFilter!==xr&&S.minFilter!==wi||S.type===ni&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===In&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function K(C,S){let I=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let V=S.source,q=d.get(V);q===void 0&&(q={},d.set(V,q));let re=F(S);if(re!==C.__cacheKey){q[re]===void 0&&(q[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),q[re].usedTimes++;let be=q[C.__cacheKey];be!==void 0&&(q[C.__cacheKey].usedTimes--,be.usedTimes===0&&M(S)),C.__cacheKey=re,C.__webglTexture=q[re].texture}return I}function ce(C,S,I){let V=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=i.TEXTURE_3D);let q=K(C,S),re=S.source;t.bindTexture(V,C.__webglTexture,i.TEXTURE0+I);let be=n.get(re);if(re.version!==be.__version||q===!0){t.activeTexture(i.TEXTURE0+I);let ie=ft.getPrimaries(ft.workingColorSpace),Se=S.colorSpace===_n?null:ft.getPrimaries(S.colorSpace),Ne=S.colorSpace===_n||ie===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Oe=p(S)&&g(S.image)===!1,ue=b(S.image,Oe,!1,s.maxTextureSize);ue=we(S,ue);let pe=g(ue)||o,xe=r.convert(S.format,S.colorSpace),de=r.convert(S.type),me=_(S.internalFormat,xe,de,S.colorSpace,S.isVideoTexture);z(V,S,pe);let Ae,Le=S.mipmaps,He=o&&S.isVideoTexture!==!0&&me!==wd,ke=be.__version===void 0||q===!0,Ue=E(S,ue,pe);if(S.isDepthTexture)me=i.DEPTH_COMPONENT,o?S.type===ni?me=i.DEPTH_COMPONENT32F:S.type===yi?me=i.DEPTH_COMPONENT24:S.type===Yi?me=i.DEPTH24_STENCIL8:me=i.DEPTH_COMPONENT16:S.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Ki&&me===i.DEPTH_COMPONENT&&S.type!==gl&&S.type!==yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=yi,de=r.convert(S.type)),S.format===Hs&&me===i.DEPTH_COMPONENT&&(me=i.DEPTH_STENCIL,S.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Yi,de=r.convert(S.type))),ke&&(He?t.texStorage2D(i.TEXTURE_2D,1,me,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,me,ue.width,ue.height,0,xe,de,null));else if(S.isDataTexture)if(Le.length>0&&pe){He&&ke&&t.texStorage2D(i.TEXTURE_2D,Ue,me,Le[0].width,Le[0].height);for(let _e=0,H=Le.length;_e<H;_e++)Ae=Le[_e],He?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,xe,de,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,me,Ae.width,Ae.height,0,xe,de,Ae.data);S.generateMipmaps=!1}else He?(ke&&t.texStorage2D(i.TEXTURE_2D,Ue,me,ue.width,ue.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,xe,de,ue.data)):t.texImage2D(i.TEXTURE_2D,0,me,ue.width,ue.height,0,xe,de,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){He&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,me,Le[0].width,Le[0].height,ue.depth);for(let _e=0,H=Le.length;_e<H;_e++)Ae=Le[_e],S.format!==yn?xe!==null?He?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ue.depth,xe,Ae.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,me,Ae.width,Ae.height,ue.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ue.depth,xe,de,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,me,Ae.width,Ae.height,ue.depth,0,xe,de,Ae.data)}else{He&&ke&&t.texStorage2D(i.TEXTURE_2D,Ue,me,Le[0].width,Le[0].height);for(let _e=0,H=Le.length;_e<H;_e++)Ae=Le[_e],S.format!==yn?xe!==null?He?t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,xe,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,me,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,xe,de,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,me,Ae.width,Ae.height,0,xe,de,Ae.data)}else if(S.isDataArrayTexture)He?(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,me,ue.width,ue.height,ue.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,xe,de,ue.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,ue.width,ue.height,ue.depth,0,xe,de,ue.data);else if(S.isData3DTexture)He?(ke&&t.texStorage3D(i.TEXTURE_3D,Ue,me,ue.width,ue.height,ue.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,xe,de,ue.data)):t.texImage3D(i.TEXTURE_3D,0,me,ue.width,ue.height,ue.depth,0,xe,de,ue.data);else if(S.isFramebufferTexture){if(ke)if(He)t.texStorage2D(i.TEXTURE_2D,Ue,me,ue.width,ue.height);else{let _e=ue.width,H=ue.height;for(let oe=0;oe<Ue;oe++)t.texImage2D(i.TEXTURE_2D,oe,me,_e,H,0,xe,de,null),_e>>=1,H>>=1}}else if(Le.length>0&&pe){He&&ke&&t.texStorage2D(i.TEXTURE_2D,Ue,me,Le[0].width,Le[0].height);for(let _e=0,H=Le.length;_e<H;_e++)Ae=Le[_e],He?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,xe,de,Ae):t.texImage2D(i.TEXTURE_2D,_e,me,xe,de,Ae);S.generateMipmaps=!1}else He?(ke&&t.texStorage2D(i.TEXTURE_2D,Ue,me,ue.width,ue.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,de,ue)):t.texImage2D(i.TEXTURE_2D,0,me,xe,de,ue);v(S,pe)&&x(V),be.__version=re.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function le(C,S,I){if(S.image.length!==6)return;let V=K(C,S),q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+I);let re=n.get(q);if(q.version!==re.__version||V===!0){t.activeTexture(i.TEXTURE0+I);let be=ft.getPrimaries(ft.workingColorSpace),ie=S.colorSpace===_n?null:ft.getPrimaries(S.colorSpace),Se=S.colorSpace===_n||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=S.isCompressedTexture||S.image[0].isCompressedTexture,Oe=S.image[0]&&S.image[0].isDataTexture,ue=[];for(let _e=0;_e<6;_e++)!Ne&&!Oe?ue[_e]=b(S.image[_e],!1,!0,s.maxCubemapSize):ue[_e]=Oe?S.image[_e].image:S.image[_e],ue[_e]=we(S,ue[_e]);let pe=ue[0],xe=g(pe)||o,de=r.convert(S.format,S.colorSpace),me=r.convert(S.type),Ae=_(S.internalFormat,de,me,S.colorSpace),Le=o&&S.isVideoTexture!==!0,He=re.__version===void 0||V===!0,ke=E(S,pe,xe);z(i.TEXTURE_CUBE_MAP,S,xe);let Ue;if(Ne){Le&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Ae,pe.width,pe.height);for(let _e=0;_e<6;_e++){Ue=ue[_e].mipmaps;for(let H=0;H<Ue.length;H++){let oe=Ue[H];S.format!==yn?de!==null?Le?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H,0,0,oe.width,oe.height,de,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H,Ae,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H,0,0,oe.width,oe.height,de,me,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H,Ae,oe.width,oe.height,0,de,me,oe.data)}}}else{Ue=S.mipmaps,Le&&He&&(Ue.length>0&&ke++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Ae,ue[0].width,ue[0].height));for(let _e=0;_e<6;_e++)if(Oe){Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue[_e].width,ue[_e].height,de,me,ue[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ae,ue[_e].width,ue[_e].height,0,de,me,ue[_e].data);for(let H=0;H<Ue.length;H++){let ae=Ue[H].image[_e].image;Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H+1,0,0,ae.width,ae.height,de,me,ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H+1,Ae,ae.width,ae.height,0,de,me,ae.data)}}else{Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,me,ue[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ae,de,me,ue[_e]);for(let H=0;H<Ue.length;H++){let oe=Ue[H];Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H+1,0,0,de,me,oe.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,H+1,Ae,de,me,oe.image[_e])}}}v(S,xe)&&x(i.TEXTURE_CUBE_MAP),re.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,I,V,q,re){let be=r.convert(I.format,I.colorSpace),ie=r.convert(I.type),Se=_(I.internalFormat,be,ie,I.colorSpace);if(!n.get(S).__hasExternalTextures){let Oe=Math.max(1,S.width>>re),ue=Math.max(1,S.height>>re);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,re,Se,Oe,ue,S.depth,0,be,ie,null):t.texImage2D(q,re,Se,Oe,ue,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ne(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,q,n.get(I).__webglTexture,0,Pe(S)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,q,n.get(I).__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,S,I){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let V=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(I||ne(S)){let q=S.depthTexture;q&&q.isDepthTexture&&(q.type===ni?V=i.DEPTH_COMPONENT32F:q.type===yi&&(V=i.DEPTH_COMPONENT24));let re=Pe(S);ne(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,V,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,re,V,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,V,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let V=Pe(S);I&&ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,i.DEPTH24_STENCIL8,S.width,S.height):ne(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let V=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let q=0;q<V.length;q++){let re=V[q],be=r.convert(re.format,re.colorSpace),ie=r.convert(re.type),Se=_(re.internalFormat,be,ie,re.colorSpace),Ne=Pe(S);I&&ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Se,S.width,S.height):ne(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let V=n.get(S.depthTexture).__webglTexture,q=Pe(S);if(S.depthTexture.format===Ki)ne(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(S.depthTexture.format===Hs)ne(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ee(C){let S=n.get(C),I=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ve(S.__webglFramebuffer,C)}else if(I){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]=i.createRenderbuffer(),ge(S.__webglDepthbuffer[V],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),ge(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(C,S,I){let V=n.get(C);S!==void 0&&Q(V.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ee(C)}function U(C){let S=C.texture,I=n.get(C),V=n.get(S);C.addEventListener("dispose",A),C.isWebGLMultipleRenderTargets!==!0&&(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=S.version,a.memory.textures++);let q=C.isWebGLCubeRenderTarget===!0,re=C.isWebGLMultipleRenderTargets===!0,be=g(C)||o;if(q){I.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(o&&S.mipmaps&&S.mipmaps.length>0){I.__webglFramebuffer[ie]=[];for(let Se=0;Se<S.mipmaps.length;Se++)I.__webglFramebuffer[ie][Se]=i.createFramebuffer()}else I.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){I.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)I.__webglFramebuffer[ie]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(re)if(s.drawBuffers){let ie=C.texture;for(let Se=0,Ne=ie.length;Se<Ne;Se++){let Oe=n.get(ie[Se]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&ne(C)===!1){let ie=re?S:[S];I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Se=0;Se<ie.length;Se++){let Ne=ie[Se];I.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[Se]);let Oe=r.convert(Ne.format,Ne.colorSpace),ue=r.convert(Ne.type),pe=_(Ne.internalFormat,Oe,ue,Ne.colorSpace,C.isXRRenderTarget===!0),xe=Pe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,I.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(I.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),z(i.TEXTURE_CUBE_MAP,S,be);for(let ie=0;ie<6;ie++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)Q(I.__webglFramebuffer[ie][Se],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se);else Q(I.__webglFramebuffer[ie],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);v(S,be)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ie=C.texture;for(let Se=0,Ne=ie.length;Se<Ne;Se++){let Oe=ie[Se],ue=n.get(Oe);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),z(i.TEXTURE_2D,Oe,be),Q(I.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),v(Oe,be)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ie,V.__webglTexture),z(ie,S,be),o&&S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)Q(I.__webglFramebuffer[Se],C,S,i.COLOR_ATTACHMENT0,ie,Se);else Q(I.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ie,0);v(S,be)&&x(ie),t.unbindTexture()}C.depthBuffer&&Ee(C)}function Te(C){let S=g(C)||o,I=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let V=0,q=I.length;V<q;V++){let re=I[V];if(v(re,S)){let be=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ie=n.get(re).__webglTexture;t.bindTexture(be,ie),x(be),t.unbindTexture()}}}function he(C){if(o&&C.samples>0&&ne(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],I=C.width,V=C.height,q=i.COLOR_BUFFER_BIT,re=[],be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(C),Se=C.isWebGLMultipleRenderTargets===!0;if(Se)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){re.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&re.push(be);let Oe=ie.__ignoreDepthValues!==void 0?ie.__ignoreDepthValues:!1;if(Oe===!1&&(C.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),Se&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ne]),Oe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[be]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[be])),Se){let ue=n.get(S[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,I,V,0,0,I,V,q,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ne]);let Oe=n.get(S[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}}function Pe(C){return Math.min(s.maxSamples,C.samples)}function ne(C){let S=n.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function we(C,S){let I=C.colorSpace,V=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Sc||I!==Ot&&I!==_n&&(ft.getTransfer(I)===_t?o===!1?e.has("EXT_sRGB")===!0&&V===yn?(C.format=Sc,C.minFilter=Kt,C.generateMipmaps=!1):S=Ha.sRGBToLinear(S):(V!==yn||q!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),S}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=J,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ne}function Kx(i,e,t){let n=t.isWebGL2;function s(r,a=_n){let o,c=ft.getTransfer(a);if(r===Vn)return i.UNSIGNED_BYTE;if(r===vd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===yd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ap)return i.BYTE;if(r===Rp)return i.SHORT;if(r===gl)return i.UNSIGNED_SHORT;if(r===xd)return i.INT;if(r===yi)return i.UNSIGNED_INT;if(r===ni)return i.FLOAT;if(r===In)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Cp)return i.ALPHA;if(r===yn)return i.RGBA;if(r===Pp)return i.LUMINANCE;if(r===Lp)return i.LUMINANCE_ALPHA;if(r===Ki)return i.DEPTH_COMPONENT;if(r===Hs)return i.DEPTH_STENCIL;if(r===Sc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===bl)return i.RED;if(r===_d)return i.RED_INTEGER;if(r===Dp)return i.RG;if(r===Md)return i.RG_INTEGER;if(r===Ed)return i.RGBA_INTEGER;if(r===Ho||r===Bo||r===ko||r===zo)if(c===_t)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ho)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ho)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Oh||r===Hh||r===Bh||r===kh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Oh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zh||r===Vh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zh)return c===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Vh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gh||r===Wh||r===qh||r===Xh||r===jh||r===Yh||r===Kh||r===Jh||r===Zh||r===Qh||r===$h||r===eu||r===tu||r===nu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Gh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===jh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Yh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Qh)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$h)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===eu)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tu)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===nu)return c===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vo||r===iu||r===su)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Vo)return c===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===iu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===su)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ip||r===ru||r===au||r===ou)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Vo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ru)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===au)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ou)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yi?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var kc=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vt=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zc=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,b=t.getContextAttributes(),g=null,p=null,v=[],x=[],_=new Ce,E=null,w=new Mt;w.layers.enable(1),w.viewport=new ct;let T=new Mt;T.layers.enable(2),T.viewport=new ct;let A=[w,T],y=new kc;y.layers.enable(1),y.layers.enable(2);let M=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=v[z];return K===void 0&&(K=new Mr,v[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=v[z];return K===void 0&&(K=new Mr,v[z]=K),K.getGripSpace()},this.getHand=function(z){let K=v[z];return K===void 0&&(K=new Mr,v[z]=K),K.getHandSpace()};function N(z){let K=x.indexOf(z.inputSource);if(K===-1)return;let ce=v[K];ce!==void 0&&(ce.update(z.inputSource,z.frame,l||a),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let z=0;z<v.length;z++){let K=x[z];K!==null&&(x[z]=null,v[z].disconnect(K))}M=null,D=null,e.setRenderTarget(g),f=null,d=null,u=null,s=null,p=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:s.renderState.layers===void 0?b.antialias:!0,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new St(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let K=null,ce=null,le=null;b.depth&&(le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=b.stencil?Hs:Ki,ce=b.stencil?Yi:yi);let Q={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new St(d.textureWidth,d.textureHeight,{format:yn,type:Vn,depthTexture:new Vs(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0});let ge=e.properties.get(p);ge.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(z){for(let K=0;K<z.removed.length;K++){let ce=z.removed[K],le=x.indexOf(ce);le>=0&&(x[le]=null,v[le].disconnect(ce))}for(let K=0;K<z.added.length;K++){let ce=z.added[K],le=x.indexOf(ce);if(le===-1){for(let ge=0;ge<v.length;ge++)if(ge>=x.length){x.push(ce),le=ge;break}else if(x[ge]===null){x[ge]=ce,le=ge;break}if(le===-1)break}let Q=v[le];Q&&Q.connect(ce)}}let F=new R,k=new R;function Y(z,K,ce){F.setFromMatrixPosition(K.matrixWorld),k.setFromMatrixPosition(ce.matrixWorld);let le=F.distanceTo(k),Q=K.projectionMatrix.elements,ge=ce.projectionMatrix.elements,ve=Q[14]/(Q[10]-1),Ee=Q[14]/(Q[10]+1),J=(Q[9]+1)/Q[5],U=(Q[9]-1)/Q[5],Te=(Q[8]-1)/Q[0],he=(ge[8]+1)/ge[0],Pe=ve*Te,ne=ve*he,De=le/(-Te+he),we=De*-Te;K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(we),z.translateZ(De),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let C=ve+De,S=Ee+De,I=Pe-we,V=ne+(le-we),q=J*Ee/S*C,re=U*Ee/S*C;z.projectionMatrix.makePerspective(I,V,q,re,C,S),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function W(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;y.near=T.near=w.near=z.near,y.far=T.far=w.far=z.far,(M!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,D=y.far);let K=z.parent,ce=y.cameras;W(y,K);for(let le=0;le<ce.length;le++)W(ce[le],K);ce.length===2?Y(y,w,T):y.projectionMatrix.copy(w.projectionMatrix),B(z,y,K)};function B(z,K,ce){ce===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ks*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)};let $=null;function X(z,K){if(h=K.getViewerPose(l||a),m=K,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let le=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let Q=0;Q<ce.length;Q++){let ge=ce[Q],ve=null;if(f!==null)ve=f.getViewport(ge);else{let J=u.getViewSubImage(d,ge);ve=J.viewport,Q===0&&(e.setRenderTargetTextures(p,J.colorTexture,d.ignoreDepthValues?void 0:J.depthStencilTexture),e.setRenderTarget(p))}let Ee=A[Q];Ee===void 0&&(Ee=new Mt,Ee.layers.enable(Q),Ee.viewport=new ct,A[Q]=Ee),Ee.matrix.fromArray(ge.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ge.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(ve.x,ve.y,ve.width,ve.height),Q===0&&(y.matrix.copy(Ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(Ee)}}for(let ce=0;ce<v.length;ce++){let le=x[ce],Q=v[ce];le!==null&&Q!==void 0&&Q.update(le,K,l||a)}$&&$(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let fe=new Id;fe.setAnimationLoop(X),this.setAnimationLoop=function(z){$=z},this.dispose=function(){}}};function Zx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let E=x.program;n.updateUBOMapping(v,E);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let x=u();v.__bindingPointIndex=x;let _=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,T=_.length;w<T;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,M=A.length;y<M;y++){let D=A[y];if(f(D,w,y,E)===!0){let N=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],L=0;for(let F=0;F<O.length;F++){let k=O[F],Y=b(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+L,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,_,E){let w=v.value,T=x+"_"+_;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{let A=E[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function m(v){let x=v.uniforms,_=0,E=16;for(let T=0,A=x.length;T<A;T++){let y=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,D=y.length;M<D;M++){let N=y[M],O=Array.isArray(N.value)?N.value:[N.value];for(let L=0,F=O.length;L<F;L++){let k=O[L],Y=b(k),W=_%E;W!==0&&E-W<Y.boundary&&(_+=E-W),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Y.storage}}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function b(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){let x=v.target;x.removeEventListener("dispose",g);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var es=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),m=new Int32Array(4),b=null,g=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this._useLegacyLights=!1,this.toneMapping=Ei,this.toneMappingExposure=1;let x=this,_=!1,E=0,w=0,T=null,A=-1,y=null,M=new ct,D=new ct,N=null,O=new j(0),L=0,F=t.width,k=t.height,Y=1,W=null,B=null,$=new ct(0,0,F,k),X=new ct(0,0,F,k),fe=!1,z=new Rr,K=!1,ce=!1,le=null,Q=new Ve,ge=new Ce,ve=new R,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function J(){return T===null?Y:1}let U=n;function Te(P,G){for(let te=0;te<P.length;te++){let se=P[te],ee=t.getContext(se,G);if(ee!==null)return ee}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ul}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",oe,!1),U===null){let G=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&G.shift(),U=Te(G,P),U===null)throw Te(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let he,Pe,ne,De,we,C,S,I,V,q,re,be,ie,Se,Ne,Oe,ue,pe,xe,de,me,Ae,Le,He;function ke(){he=new bb(U),Pe=new ub(U,he,e),he.init(Pe),Ae=new Kx(U,he,Pe),ne=new jx(U,he,Pe),De=new yb(U),we=new Nx,C=new Yx(U,he,ne,we,Pe,Ae,De),S=new fb(x),I=new gb(x),V=new Rm(U,Pe),Le=new lb(U,he,V,Pe),q=new xb(U,V,De,Le),re=new wb(U,q,V,De),xe=new Eb(U,Pe,C),Oe=new db(we),be=new Ux(x,S,I,he,Pe,Le,Oe),ie=new Zx(x,we),Se=new Ox,Ne=new Gx(he,Pe),pe=new cb(x,S,I,ne,re,d,c),ue=new Xx(x,re,Pe),He=new Qx(U,De,Pe,ne),de=new hb(U,he,De,Pe),me=new vb(U,he,De,Pe),De.programs=be.programs,x.capabilities=Pe,x.extensions=he,x.properties=we,x.renderLists=Se,x.shadowMap=ue,x.state=ne,x.info=De}ke();let Ue=new zc(x,U);this.xr=Ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=he.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=he.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P!==void 0&&(Y=P,this.setSize(F,k,!1))},this.getSize=function(P){return P.set(F,k)},this.setSize=function(P,G,te=!0){if(Ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,k=G,t.width=Math.floor(P*Y),t.height=Math.floor(G*Y),te===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(F*Y,k*Y).floor()},this.setDrawingBufferSize=function(P,G,te){F=P,k=G,Y=te,t.width=Math.floor(P*te),t.height=Math.floor(G*te),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,G,te,se){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,G,te,se),ne.viewport(M.copy($).multiplyScalar(Y).floor())},this.getScissor=function(P){return P.copy(X)},this.setScissor=function(P,G,te,se){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,G,te,se),ne.scissor(D.copy(X).multiplyScalar(Y).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){ne.setScissorTest(fe=P)},this.setOpaqueSort=function(P){W=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(P=!0,G=!0,te=!0){let se=0;if(P){let ee=!1;if(T!==null){let Fe=T.texture.format;ee=Fe===Ed||Fe===Md||Fe===_d}if(ee){let Fe=T.texture.type,ze=Fe===Vn||Fe===yi||Fe===gl||Fe===Yi||Fe===vd||Fe===yd,qe=pe.getClearColor(),je=pe.getClearAlpha(),nt=qe.r,Ze=qe.g,$e=qe.b;ze?(f[0]=nt,f[1]=Ze,f[2]=$e,f[3]=je,U.clearBufferuiv(U.COLOR,0,f)):(m[0]=nt,m[1]=Ze,m[2]=$e,m[3]=je,U.clearBufferiv(U.COLOR,0,m))}else se|=U.COLOR_BUFFER_BIT}G&&(se|=U.DEPTH_BUFFER_BIT),te&&(se|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Se.dispose(),Ne.dispose(),we.dispose(),S.dispose(),I.dispose(),re.dispose(),Le.dispose(),He.dispose(),be.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Ct),Ue.removeEventListener("sessionend",ut),le&&(le.dispose(),le=null),sn.stop()};function _e(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let P=De.autoReset,G=ue.enabled,te=ue.autoUpdate,se=ue.needsUpdate,ee=ue.type;ke(),De.autoReset=P,ue.enabled=G,ue.autoUpdate=te,ue.needsUpdate=se,ue.type=ee}function oe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ae(P){let G=P.target;G.removeEventListener("dispose",ae),Re(G)}function Re(P){ye(P),we.remove(P)}function ye(P){let G=we.get(P).programs;G!==void 0&&(G.forEach(function(te){be.releaseProgram(te)}),P.isShaderMaterial&&be.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,te,se,ee,Fe){G===null&&(G=Ee);let ze=ee.isMesh&&ee.matrixWorld.determinant()<0,qe=qf(P,G,te,se,ee);ne.setMaterial(se,ze);let je=te.index,nt=1;if(se.wireframe===!0){if(je=q.getWireframeAttribute(te),je===void 0)return;nt=2}let Ze=te.drawRange,$e=te.attributes.position,Pt=Ze.start*nt,fn=(Ze.start+Ze.count)*nt;Fe!==null&&(Pt=Math.max(Pt,Fe.start*nt),fn=Math.min(fn,(Fe.start+Fe.count)*nt)),je!==null?(Pt=Math.max(Pt,0),fn=Math.min(fn,je.count)):$e!=null&&(Pt=Math.max(Pt,0),fn=Math.min(fn,$e.count));let Vt=fn-Pt;if(Vt<0||Vt===1/0)return;Le.setup(ee,se,qe,te,je);let jn,wt=de;if(je!==null&&(jn=V.get(je),wt=me,wt.setIndex(jn)),ee.isMesh)se.wireframe===!0?(ne.setLineWidth(se.wireframeLinewidth*J()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(ee.isLine){let st=se.linewidth;st===void 0&&(st=1),ne.setLineWidth(st*J()),ee.isLineSegments?wt.setMode(U.LINES):ee.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else ee.isPoints?wt.setMode(U.POINTS):ee.isSprite&&wt.setMode(U.TRIANGLES);if(ee.isBatchedMesh)wt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else if(ee.isInstancedMesh)wt.renderInstances(Pt,Vt,ee.count);else if(te.isInstancedBufferGeometry){let st=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Uo=Math.min(te.instanceCount,st);wt.renderInstances(Pt,Vt,Uo)}else wt.render(Pt,Vt)};function Je(P,G,te){P.transparent===!0&&P.side===qt&&P.forceSinglePass===!1?(P.side=Nt,P.needsUpdate=!0,Jr(P,G,te),P.side=Gn,P.needsUpdate=!0,Jr(P,G,te),P.side=qt):Jr(P,G,te)}this.compile=function(P,G,te=null){te===null&&(te=P),g=Ne.get(te),g.init(),v.push(g),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),P!==te&&P.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),g.setupLights(x._useLegacyLights);let se=new Set;return P.traverse(function(ee){let Fe=ee.material;if(Fe)if(Array.isArray(Fe))for(let ze=0;ze<Fe.length;ze++){let qe=Fe[ze];Je(qe,te,ee),se.add(qe)}else Je(Fe,te,ee),se.add(Fe)}),v.pop(),g=null,se},this.compileAsync=function(P,G,te=null){let se=this.compile(P,G,te);return new Promise(ee=>{function Fe(){if(se.forEach(function(ze){we.get(ze).currentProgram.isReady()&&se.delete(ze)}),se.size===0){ee(P);return}setTimeout(Fe,10)}he.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ht=null;function et(P){ht&&ht(P)}function Ct(){sn.stop()}function ut(){sn.start()}let sn=new Id;sn.setAnimationLoop(et),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(P){ht=P,Ue.setAnimationLoop(P),P===null?sn.stop():sn.start()},Ue.addEventListener("sessionstart",Ct),Ue.addEventListener("sessionend",ut),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(G),G=Ue.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,G,T),g=Ne.get(P,v.length),g.init(),v.push(g),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(Q),ce=this.localClippingEnabled,K=Oe.init(this.clippingPlanes,ce),b=Se.get(P,p.length),b.init(),p.push(b),Hn(P,G,0,x.sortObjects),b.finish(),x.sortObjects===!0&&b.sort(W,B),this.info.render.frame++,K===!0&&Oe.beginShadows();let te=g.state.shadowsArray;if(ue.render(te,P,G),K===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(b,P),g.setupLights(x._useLegacyLights),G.isArrayCamera){let se=G.cameras;for(let ee=0,Fe=se.length;ee<Fe;ee++){let ze=se[ee];Th(b,P,ze,ze.viewport)}}else Th(b,P,G);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(x,P,G),Le.resetDefaultState(),A=-1,y=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,p.pop(),p.length>0?b=p[p.length-1]:b=null};function Hn(P,G,te,se){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||z.intersectsSprite(P)){se&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);let ze=re.update(P),qe=P.material;qe.visible&&b.push(P,ze,qe,te,ve.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||z.intersectsObject(P))){let ze=re.update(P),qe=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ve.copy(ze.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(qe)){let je=ze.groups;for(let nt=0,Ze=je.length;nt<Ze;nt++){let $e=je[nt],Pt=qe[$e.materialIndex];Pt&&Pt.visible&&b.push(P,ze,Pt,te,ve.z,$e)}}else qe.visible&&b.push(P,ze,qe,te,ve.z,null)}}let Fe=P.children;for(let ze=0,qe=Fe.length;ze<qe;ze++)Hn(Fe[ze],G,te,se)}function Th(P,G,te,se){let ee=P.opaque,Fe=P.transmissive,ze=P.transparent;g.setupLightsView(te),K===!0&&Oe.setGlobalState(x.clippingPlanes,te),Fe.length>0&&Wf(ee,Fe,G,te),se&&ne.viewport(M.copy(se)),ee.length>0&&Kr(ee,G,te),Fe.length>0&&Kr(Fe,G,te),ze.length>0&&Kr(ze,G,te),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Wf(P,G,te,se){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;let Fe=Pe.isWebGL2;le===null&&(le=new St(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")?In:Vn,minFilter:wi,samples:Fe?4:0})),x.getDrawingBufferSize(ge),Fe?le.setSize(ge.x,ge.y):le.setSize(Oa(ge.x),Oa(ge.y));let ze=x.getRenderTarget();x.setRenderTarget(le),x.getClearColor(O),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let qe=x.toneMapping;x.toneMapping=Ei,Kr(P,te,se),C.updateMultisampleRenderTarget(le),C.updateRenderTargetMipmap(le);let je=!1;for(let nt=0,Ze=G.length;nt<Ze;nt++){let $e=G[nt],Pt=$e.object,fn=$e.geometry,Vt=$e.material,jn=$e.group;if(Vt.side===qt&&Pt.layers.test(se.layers)){let wt=Vt.side;Vt.side=Nt,Vt.needsUpdate=!0,Sh(Pt,te,se,fn,Vt,jn),Vt.side=wt,Vt.needsUpdate=!0,je=!0}}je===!0&&(C.updateMultisampleRenderTarget(le),C.updateRenderTargetMipmap(le)),x.setRenderTarget(ze),x.setClearColor(O,L),x.toneMapping=qe}function Kr(P,G,te){let se=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,Fe=P.length;ee<Fe;ee++){let ze=P[ee],qe=ze.object,je=ze.geometry,nt=se===null?ze.material:se,Ze=ze.group;qe.layers.test(te.layers)&&Sh(qe,G,te,je,nt,Ze)}}function Sh(P,G,te,se,ee,Fe){P.onBeforeRender(x,G,te,se,ee,Fe),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ee.onBeforeRender(x,G,te,se,P,Fe),ee.transparent===!0&&ee.side===qt&&ee.forceSinglePass===!1?(ee.side=Nt,ee.needsUpdate=!0,x.renderBufferDirect(te,G,se,ee,P,Fe),ee.side=Gn,ee.needsUpdate=!0,x.renderBufferDirect(te,G,se,ee,P,Fe),ee.side=qt):x.renderBufferDirect(te,G,se,ee,P,Fe),P.onAfterRender(x,G,te,se,ee,Fe)}function Jr(P,G,te){G.isScene!==!0&&(G=Ee);let se=we.get(P),ee=g.state.lights,Fe=g.state.shadowsArray,ze=ee.state.version,qe=be.getParameters(P,ee.state,Fe,G,te),je=be.getProgramCacheKey(qe),nt=se.programs;se.environment=P.isMeshStandardMaterial?G.environment:null,se.fog=G.fog,se.envMap=(P.isMeshStandardMaterial?I:S).get(P.envMap||se.environment),nt===void 0&&(P.addEventListener("dispose",ae),nt=new Map,se.programs=nt);let Ze=nt.get(je);if(Ze!==void 0){if(se.currentProgram===Ze&&se.lightsStateVersion===ze)return Rh(P,qe),Ze}else qe.uniforms=be.getUniforms(P),P.onBuild(te,qe,x),P.onBeforeCompile(qe,x),Ze=be.acquireProgram(qe,je),nt.set(je,Ze),se.uniforms=qe.uniforms;let $e=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($e.clippingPlanes=Oe.uniform),Rh(P,qe),se.needsLights=jf(P),se.lightsStateVersion=ze,se.needsLights&&($e.ambientLightColor.value=ee.state.ambient,$e.lightProbe.value=ee.state.probe,$e.directionalLights.value=ee.state.directional,$e.directionalLightShadows.value=ee.state.directionalShadow,$e.spotLights.value=ee.state.spot,$e.spotLightShadows.value=ee.state.spotShadow,$e.rectAreaLights.value=ee.state.rectArea,$e.ltc_1.value=ee.state.rectAreaLTC1,$e.ltc_2.value=ee.state.rectAreaLTC2,$e.pointLights.value=ee.state.point,$e.pointLightShadows.value=ee.state.pointShadow,$e.hemisphereLights.value=ee.state.hemi,$e.directionalShadowMap.value=ee.state.directionalShadowMap,$e.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,$e.spotShadowMap.value=ee.state.spotShadowMap,$e.spotLightMatrix.value=ee.state.spotLightMatrix,$e.spotLightMap.value=ee.state.spotLightMap,$e.pointShadowMap.value=ee.state.pointShadowMap,$e.pointShadowMatrix.value=ee.state.pointShadowMatrix),se.currentProgram=Ze,se.uniformsList=null,Ze}function Ah(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=Ns.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Rh(P,G){let te=we.get(P);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function qf(P,G,te,se,ee){G.isScene!==!0&&(G=Ee),C.resetTextureUnits();let Fe=G.fog,ze=se.isMeshStandardMaterial?G.environment:null,qe=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ot,je=(se.isMeshStandardMaterial?I:S).get(se.envMap||ze),nt=se.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ze=!!te.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),$e=!!te.morphAttributes.position,Pt=!!te.morphAttributes.normal,fn=!!te.morphAttributes.color,Vt=Ei;se.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Vt=x.toneMapping);let jn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,wt=jn!==void 0?jn.length:0,st=we.get(se),Uo=g.state.lights;if(K===!0&&(ce===!0||P!==y)){let xn=P===y&&se.id===A;Oe.setState(se,P,xn)}let Tt=!1;se.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Uo.state.version||st.outputColorSpace!==qe||ee.isBatchedMesh&&st.batching===!1||!ee.isBatchedMesh&&st.batching===!0||ee.isInstancedMesh&&st.instancing===!1||!ee.isInstancedMesh&&st.instancing===!0||ee.isSkinnedMesh&&st.skinning===!1||!ee.isSkinnedMesh&&st.skinning===!0||ee.isInstancedMesh&&st.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&st.instancingColor===!1&&ee.instanceColor!==null||st.envMap!==je||se.fog===!0&&st.fog!==Fe||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Oe.numPlanes||st.numIntersection!==Oe.numIntersection)||st.vertexAlphas!==nt||st.vertexTangents!==Ze||st.morphTargets!==$e||st.morphNormals!==Pt||st.morphColors!==fn||st.toneMapping!==Vt||Pe.isWebGL2===!0&&st.morphTargetsCount!==wt)&&(Tt=!0):(Tt=!0,st.__version=se.version);let Hi=st.currentProgram;Tt===!0&&(Hi=Jr(se,G,ee));let Ch=!1,or=!1,No=!1,Zt=Hi.getUniforms(),Bi=st.uniforms;if(ne.useProgram(Hi.program)&&(Ch=!0,or=!0,No=!0),se.id!==A&&(A=se.id,or=!0),Ch||y!==P){Zt.setValue(U,"projectionMatrix",P.projectionMatrix),Zt.setValue(U,"viewMatrix",P.matrixWorldInverse);let xn=Zt.map.cameraPosition;xn!==void 0&&xn.setValue(U,ve.setFromMatrixPosition(P.matrixWorld)),Pe.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,or=!0,No=!0)}if(ee.isSkinnedMesh){Zt.setOptional(U,ee,"bindMatrix"),Zt.setOptional(U,ee,"bindMatrixInverse");let xn=ee.skeleton;xn&&(Pe.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Zt.setValue(U,"boneTexture",xn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ee.isBatchedMesh&&(Zt.setOptional(U,ee,"batchingTexture"),Zt.setValue(U,"batchingTexture",ee._matricesTexture,C));let Fo=te.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0&&Pe.isWebGL2===!0)&&xe.update(ee,te,Hi),(or||st.receiveShadow!==ee.receiveShadow)&&(st.receiveShadow=ee.receiveShadow,Zt.setValue(U,"receiveShadow",ee.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Bi.envMap.value=je,Bi.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),or&&(Zt.setValue(U,"toneMappingExposure",x.toneMappingExposure),st.needsLights&&Xf(Bi,No),Fe&&se.fog===!0&&ie.refreshFogUniforms(Bi,Fe),ie.refreshMaterialUniforms(Bi,se,Y,k,le),Ns.upload(U,Ah(st),Bi,C)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ns.upload(U,Ah(st),Bi,C),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Zt.setValue(U,"center",ee.center),Zt.setValue(U,"modelViewMatrix",ee.modelViewMatrix),Zt.setValue(U,"normalMatrix",ee.normalMatrix),Zt.setValue(U,"modelMatrix",ee.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let xn=se.uniformsGroups;for(let Oo=0,Yf=xn.length;Oo<Yf;Oo++)if(Pe.isWebGL2){let Ph=xn[Oo];He.update(Ph,Hi),He.bind(Ph,Hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hi}function Xf(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function jf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,G,te){we.get(P.texture).__webglTexture=G,we.get(P.depthTexture).__webglTexture=te;let se=we.get(P);se.__hasExternalTextures=!0,se.__hasExternalTextures&&(se.__autoAllocateDepthBuffer=te===void 0,se.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,G){let te=we.get(P);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,te=0){T=P,E=G,w=te;let se=!0,ee=null,Fe=!1,ze=!1;if(P){let je=we.get(P);je.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(U.FRAMEBUFFER,null),se=!1):je.__webglFramebuffer===void 0?C.setupRenderTarget(P):je.__hasExternalTextures&&C.rebindTextures(P,we.get(P.texture).__webglTexture,we.get(P.depthTexture).__webglTexture);let nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ze=!0);let Ze=we.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?ee=Ze[G][te]:ee=Ze[G],Fe=!0):Pe.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?ee=we.get(P).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[te]:ee=Ze,M.copy(P.viewport),D.copy(P.scissor),N=P.scissorTest}else M.copy($).multiplyScalar(Y).floor(),D.copy(X).multiplyScalar(Y).floor(),N=fe;if(ne.bindFramebuffer(U.FRAMEBUFFER,ee)&&Pe.drawBuffers&&se&&ne.drawBuffers(P,ee),ne.viewport(M),ne.scissor(D),ne.setScissorTest(N),Fe){let je=we.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,je.__webglTexture,te)}else if(ze){let je=we.get(P.texture),nt=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,te||0,nt)}A=-1},this.readRenderTargetPixels=function(P,G,te,se,ee,Fe,ze){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=we.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe){ne.bindFramebuffer(U.FRAMEBUFFER,qe);try{let je=P.texture,nt=je.format,Ze=je.type;if(nt!==yn&&Ae.convert(nt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $e=Ze===In&&(he.has("EXT_color_buffer_half_float")||Pe.isWebGL2&&he.has("EXT_color_buffer_float"));if(Ze!==Vn&&Ae.convert(Ze)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ze===ni&&(Pe.isWebGL2||he.has("OES_texture_float")||he.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-se&&te>=0&&te<=P.height-ee&&U.readPixels(G,te,se,ee,Ae.convert(nt),Ae.convert(Ze),Fe)}finally{let je=T!==null?we.get(T).__webglFramebuffer:null;ne.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(P,G,te=0){let se=Math.pow(2,-te),ee=Math.floor(G.image.width*se),Fe=Math.floor(G.image.height*se);C.setTexture2D(G,0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,P.x,P.y,ee,Fe),ne.unbindTexture()},this.copyTextureToTexture=function(P,G,te,se=0){let ee=G.image.width,Fe=G.image.height,ze=Ae.convert(te.format),qe=Ae.convert(te.type);C.setTexture2D(te,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,te.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,te.unpackAlignment),G.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,P.x,P.y,ee,Fe,ze,qe,G.image.data):G.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,P.x,P.y,G.mipmaps[0].width,G.mipmaps[0].height,ze,G.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,se,P.x,P.y,ze,qe,G.image),se===0&&te.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(P,G,te,se,ee=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Fe=P.max.x-P.min.x+1,ze=P.max.y-P.min.y+1,qe=P.max.z-P.min.z+1,je=Ae.convert(se.format),nt=Ae.convert(se.type),Ze;if(se.isData3DTexture)C.setTexture3D(se,0),Ze=U.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)C.setTexture2DArray(se,0),Ze=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,se.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,se.unpackAlignment);let $e=U.getParameter(U.UNPACK_ROW_LENGTH),Pt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=U.getParameter(U.UNPACK_SKIP_PIXELS),Vt=U.getParameter(U.UNPACK_SKIP_ROWS),jn=U.getParameter(U.UNPACK_SKIP_IMAGES),wt=te.isCompressedTexture?te.mipmaps[ee]:te.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,P.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,P.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,P.min.z),te.isDataTexture||te.isData3DTexture?U.texSubImage3D(Ze,ee,G.x,G.y,G.z,Fe,ze,qe,je,nt,wt.data):te.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Ze,ee,G.x,G.y,G.z,Fe,ze,qe,je,wt.data)):U.texSubImage3D(Ze,ee,G.x,G.y,G.z,Fe,ze,qe,je,nt,wt),U.pixelStorei(U.UNPACK_ROW_LENGTH,$e),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jn),ee===0&&se.generateMipmaps&&U.generateMipmap(Ze),ne.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),ne.unbindTexture()},this.resetState=function(){E=0,w=0,T=null,ne.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===vl?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ye?Ji:Sd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ji?Ye:Ot}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Vc=class extends es{};Vc.prototype.isWebGL1Renderer=!0;var hn=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new R,ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ti=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new j(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,dr=new R,Ss=new R,As=new R,Rs=new Ce,fr=new Ce,Bd=new Ve,va=new R,pr=new R,ya=new R,ju=new Ce,dc=new Ce,Yu=new Ce,ns=class extends pt{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gs(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new ts(n,3,0,!1)),Ts.setAttribute("uv",new ts(n,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-As.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_a(va.set(-.5,-.5,0),As,a,Ss,s,r),_a(pr.set(.5,-.5,0),As,a,Ss,s,r),_a(ya.set(.5,.5,0),As,a,Ss,s,r),ju.set(0,0),dc.set(1,0),Yu.set(1,1);let o=e.ray.intersectTriangle(va,pr,ya,!1,dr);if(o===null&&(_a(pr.set(-.5,.5,0),As,a,Ss,s,r),dc.set(0,1),o=e.ray.intersectTriangle(va,ya,pr,!1,dr),o===null))return;let c=e.ray.origin.distanceTo(dr);c<e.near||c>e.far||t.push({distance:c,point:dr.clone(),uv:ji.getInterpolation(dr,va,pr,ya,ju,dc,Yu,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _a(i,e,t,n,s,r){Rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*Rs.x-s*Rs.y,fr.y=s*Rs.x+r*Rs.y):fr.copy(Rs),i.copy(e),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(Bd)}var Ku=new R,Ju=new ct,Zu=new ct,$x=new R,Qu=new Ve,Ma=new R,fc=new cn,$u=new Ve,pc=new $i,Si=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(s),e.ray.intersectsSphere(fc)!==!1&&($u.copy(s).invert(),pc.copy(e.ray).applyMatrix4($u),!(this.boundingBox!==null&&pc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ju.fromBufferAttribute(s.attributes.skinIndex,e),Zu.fromBufferAttribute(s.attributes.skinWeight,e),Ku.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Zu.getComponent(r);if(a!==0){let o=Ju.getComponent(r);Qu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector($x.copy(Ku).applyMatrix4(Qu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Cr=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Lt,h=Lt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=new Ve,ev=new Ve,Xa=class i{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ev;ed.multiplyMatrices(o,t[r]),ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pr(t,e,e,yn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Cr),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ri=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Ve,td=new Ve,Ea=[],nd=new Ge,tv=new Ve,mr=new Me,gr=new cn,Un=class extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),nd.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),gr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),td.multiplyMatrices(n,Cs),mr.matrixWorld=td,mr.raycast(e,Ea);for(let a=0,o=Ea.length;a<o;a++){let c=Ea[a];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var is=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new j(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},id=new R,sd=new R,rd=new Ve,mc=new $i,wa=new cn,Ws=class extends pt{constructor(e=new at,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)id.fromBufferAttribute(t,s-1),sd.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=id.distanceTo(sd);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;rd.copy(s).invert(),mc.copy(e.ray).applyMatrix4(rd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new R,h=new R,u=new R,d=new R,f=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let x=p,_=v-1;x<_;x+=f){let E=m.getX(x),w=m.getX(x+1);if(l.fromBufferAttribute(g,E),h.fromBufferAttribute(g,w),mc.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(d);A<e.near||A>e.far||t.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let x=p,_=v-1;x<_;x+=f){if(l.fromBufferAttribute(g,x),h.fromBufferAttribute(g,x+1),mc.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},ad=new R,od=new R,qs=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(od);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ai=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new j(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cd=new Ve,Gc=new $i,Ta=new cn,Sa=new R,ai=class extends pt{constructor(e=new at,t=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;cd.copy(s).invert(),Gc.copy(e.ray).applyMatrix4(cd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);Sa.fromBufferAttribute(u,g),ld(Sa,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)Sa.fromBufferAttribute(u,m),ld(Sa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ld(i,e,t,n,s,r,a){let o=Gc.distanceSqToPoint(i);if(o<t){let c=new R;Gc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Ya=class extends Xt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Kt,this.magFilter=r!==void 0?r:Kt,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var jt=class extends Xt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ce:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],a=[],o=new R,c=new Ve;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ka=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new Ce,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wc=class extends Ka{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ml(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Aa=new R,gc=new Ml,bc=new Ml,xc=new Ml,Xs=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Aa.subVectors(s[0],s[1]).add(s[0]),l=Aa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),gc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,b,g),bc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,b,g),xc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),bc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),xc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(gc.calc(c),bc.calc(c),xc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function nv(i,e){let t=1-i;return t*t*e}function iv(i,e){return 2*(1-i)*i*e}function sv(i,e){return i*i*e}function Er(i,e,t,n){return nv(i,e)+iv(i,t)+sv(i,n)}function rv(i,e){let t=1-i;return t*t*t*e}function av(i,e){let t=1-i;return 3*t*t*i*e}function ov(i,e){return 3*(1-i)*i*i*e}function cv(i,e){return i*i*i*e}function wr(i,e,t,n,s){return rv(i,e)+av(i,t)+ov(i,n)+cv(i,s)}var qc=class extends Nn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends Nn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y),wr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends Nn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Nn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Nn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends Nn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hd(o,c.x,l.x,h.x,u.x),hd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},lv=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:Xs,CubicBezierCurve:qc,CubicBezierCurve3:Xc,EllipseCurve:Ka,LineCurve:jc,LineCurve3:Yc,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:Lr,SplineCurve:Jc});var js=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new R,h=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wn=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,b=[],g=n/2,p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function v(){let _=new R,E=new R,w=0,T=(t-e)/n;for(let A=0;A<=r;A++){let y=[],M=A/r,D=M*(t-e)+e;for(let N=0;N<=s;N++){let O=N/s,L=O*c+o,F=Math.sin(L),k=Math.cos(L);E.x=D*F,E.y=-M*n+g,E.z=D*k,u.push(E.x,E.y,E.z),_.set(F,T,k).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-M),y.push(m++)}b.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let M=b[y][A],D=b[y+1][A],N=b[y+1][A+1],O=b[y][A+1];h.push(M,D,O),h.push(D,N,O),w+=6}l.addGroup(p,w,0),p+=w}function x(_){let E=m,w=new Ce,T=new R,A=0,y=_===!0?e:t,M=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let L=N/s*c+o,F=Math.cos(L),k=Math.sin(L);T.x=y*k,T.y=g*M,T.z=y*F,u.push(T.x,T.y,T.z),d.push(0,M,0),w.x=F*.5+.5,w.y=k*.5*M+.5,f.push(w.x,w.y),m++}for(let N=0;N<s;N++){let O=E+N,L=D+N;_===!0?h.push(L,L+1,O):h.push(L+1,L,O),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class i extends Wn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zc=class i extends at{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new R,_=new R,E=new R;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],_),f(t[w+2],E),c(x,_,E,v)}function c(v,x,_,E){let w=E+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let y=v.clone().lerp(_,A/w),M=x.clone().lerp(_,A/w),D=w-A;for(let N=0;N<=D;N++)N===0&&A===w?T[A][N]=y:T[A][N]=y.clone().lerp(M,N/D)}for(let A=0;A<w;A++)for(let y=0;y<2*(w-A)-1;y++){let M=Math.floor(y/2);y%2===0?(d(T[A][M+1]),d(T[A+1][M]),d(T[A][M])):(d(T[A][M+1]),d(T[A+1][M+1]),d(T[A+1][M]))}}function l(v){let x=new R;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let v=new R;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let _=g(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(_,1-E)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let x=a[v+0],_=a[v+2],E=a[v+4],w=Math.max(x,_,E),T=Math.min(x,_,E);w>.9&&T<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let _=v*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function m(){let v=new R,x=new R,_=new R,E=new R,w=new Ce,T=new Ce,A=new Ce;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),w.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),A.set(a[M+4],a[M+5]),E.copy(v).add(x).add(_).divideScalar(3);let D=g(E);b(w,M+0,v,D),b(T,M+2,x,D),b(A,M+4,_,D)}}function b(v,x,_,E){E<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ys=class i extends Zc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ja=class i extends at{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new R,m=new Ce;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let b=0;b<s;b++){let g=b*(n+1);for(let p=0;p<n;p++){let v=p+g,x=v,_=v+n+1,E=v+n+2,w=v+1;o.push(x,_,w),o.push(_,E,w)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bn=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,d=new R,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let v=[],x=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(w+_,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let x=h[p][v+1],_=h[p][v],E=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&f.push(x,_,w),(p!==n-1||c<Math.PI)&&f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let b=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(b),u.y=(e+t*Math.cos(g))*Math.sin(b),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let b=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,v=(s+1)*f+m;a.push(b,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ur=class i extends at{constructor(e=new Lr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new Ce,h=new R,u=[],d=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function b(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),v(),p()}function g(x){h=e.getPointAt(x/t,h);let _=a.normals[x],E=a.binormals[x];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),y=-Math.cos(T);c.x=y*_.x+A*E.x,c.y=y*_.y+A*E.y,c.z=y*_.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){let E=(s+1)*(x-1)+(_-1),w=(s+1)*x+(_-1),T=(s+1)*x+_,A=(s+1)*(x-1)+_;m.push(E,w,A),m.push(w,T,A)}}function v(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)l.x=x/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new lv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ri=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new j(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nr=class extends en{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new j(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Za=class extends en{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function Ra(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ud(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function kd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qc=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ps,endingEnd:Ps}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,o=2*t-n;break;case La:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ls:a=e,c=2*n-t;break;case La:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*b+.5*m,_=f*g-f*b;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[l+E]+x*a[c+E]+_*a[u+E];return r}},Qa=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},$c=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case Qi:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Qi;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&hv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Qi;var Pi=class extends wn{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Bs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends wn{};$a.prototype.ValueTypeName="color";var oi=class extends wn{};oi.prototype.ValueTypeName="number";var el=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)We.slerpFlat(r,0,a,l-o,a,l,c);return r}},qn=class extends wn{InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.DefaultInterpolation=Qi;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends wn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Bs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends wn{};ci.prototype.ValueTypeName="vector";var Ks=class{constructor(e,t=-1,n,s=xl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(fv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=uv(c);c=ud(c,1,h),l=ud(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new oi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,b){if(f.length!==0){let g=[],p=[];kd(f,g,p,m),g.length!==0&&b.push(new u(d,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)f[d[m].morphTargets[b]]=-1;for(let b in f){let g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){let x=d[m];g.push(x.time),p.push(x.morphTarget===b?1:0)}s.push(new oi(".morphTargetInfluence["+b+"]",g,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(ci,f+".position",d,"pos",s),n(qn,f+".quaternion",d,"rot",s),n(ci,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function dv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return ci;case"color":return $a;case"quaternion":return qn;case"bool":case"boolean":return Pi;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dv(i.type);if(i.times===void 0){let t=[],n=[];kd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},pv=new tl,li=class{constructor(e){this.manager=e!==void 0?e:pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n={},nl=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends li{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($n[e]!==void 0){$n[e].push({onLoad:t,onProgress:n,onError:s});return}$n[e]=[],$n[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=$n[e],u=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:_})=>{if(x)p.close();else{b+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let w=0,T=h.length;w<T;w++){let A=h[w];A.onProgress&&A.onProgress(E)}p.enqueue(_),v()}})}}});return new Response(g)}else throw new nl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{_i.add(e,l);let h=$n[e];delete $n[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=$n[e];if(h===void 0)throw this.manager.itemError(e),l;delete $n[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var il=class extends li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Sr("img");function c(){h(),_i.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var hi=class extends li{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,a=new il(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var vc=new Ve,dd=new R,fd=new R,Or=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=class extends Or{constructor(){super(new Mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},eo=class extends Js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pd=new Ve,br=new R,yc=new R,rl=class extends Or{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),yc.copy(n.position),yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yc),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd)}},Tn=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},al=class extends Or{constructor(){super(new Mn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},to=class extends Js{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ii=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var no=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),_i.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(e,c),r.manager.itemStart(e)}};var ol=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){We.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;We.multiplyQuaternionsFlat(e,a,e,t,e,n),We.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},El="\\[\\]\\.:\\/",mv=new RegExp("["+El+"]","g"),wl="[^"+El+"]",gv="[^"+El.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",wl),xv=/(WCOD+)?/.source.replace("WCOD",gv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),_v=new RegExp("^"+bv+xv+vv+yv+"$"),Mv=["material","materials","bones","map"],cl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=cl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ll=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ps,endingEnd:Ps};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Np,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Op:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case xl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Fp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Up){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ls,s.endingEnd=Ls):(e?s.endingStart=this.zeroSlopeAtStart?Ls:Ps:s.endingStart=La,t?s.endingEnd=this.zeroSlopeAtEnd?Ls:Ps:s.endingEnd=La)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Ev=new Float32Array(1),io=class extends si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;m=new ol(xt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Qa(new Float32Array(2),new Float32Array(2),1,Ev),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ks.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=xl),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new ll(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ks.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Zs=class{constructor(e,t,n=0,s=1/0){this.ray=new $i(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return hl(e,this,n,t),n.sort(md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hl(e[s],this,n,t);return n.sort(md),n}};function md(i,e){return i.distance-e.distance}function hl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)hl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);function Xn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new at,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let m=zd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function zd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let l=0;l<i.length;++l)a.set(i[l].array,o),o+=i[l].array.length;let c=new it(a,t,n);return s!==void 0&&(c.gpuType=s),c}function Vd(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,x=o.length;v<x;v++){let _=o[v],E=i.attributes[_];c[_]=new it(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let w=i.morphAttributes[_];w&&(l[_]=new it(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let f=e*.5,m=Math.log10(1/e),b=Math.pow(10,m),g=f*b;for(let v=0;v<r;v++){let x=n?n.getX(v):v,_="";for(let E=0,w=o.length;E<w;E++){let T=o[E],A=i.getAttribute(T),y=A.itemSize;for(let M=0;M<y;M++)_+=`${~~(A[u[M]](x)*b+g)},`}if(_ in t)h.push(t[_]);else{for(let E=0,w=o.length;E<w;E++){let T=o[E],A=i.getAttribute(T),y=i.morphAttributes[T],M=A.itemSize,D=c[T],N=l[T];for(let O=0;O<M;O++){let L=u[O],F=d[O];if(D[F](a,A[L](x)),y)for(let k=0,Y=y.length;k<Y;k++)N[k][F](a,y[k][L](x))}}t[_]=a,h.push(a),a++}}let p=i.clone();for(let v in i.attributes){let x=c[v];if(p.setAttribute(v,new it(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),v in l)for(let _=0;_<l[v].length;_++){let E=l[v][_];p.morphAttributes[v][_]=new it(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(h),p}function Tl(i,e){if(e===Td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Hr||e===ao){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Hr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function uo(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new R,new R,new R],r=new R,a=new R,o=new R,c=new R;function l(b){let g=~~(b.x*n),p=~~(b.y*n),v=~~(b.z*n);return`${g},${p},${v}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,d={};for(let b=0,g=u.count/3;b<g;b++){let p=3*b,v=s[0].fromBufferAttribute(u,p+0),x=s[1].fromBufferAttribute(u,p+1),_=s[2].fromBufferAttribute(u,p+2);r.subVectors(_,x),a.subVectors(v,x);let E=new R().crossVectors(r,a).normalize();for(let w=0;w<3;w++){let T=s[w],A=l(T);A in d||(d[A]=[]),d[A].push(E)}}let f=new Float32Array(u.count*3),m=new it(f,3,!1);for(let b=0,g=u.count/3;b<g;b++){let p=3*b,v=s[0].fromBufferAttribute(u,p+0),x=s[1].fromBufferAttribute(u,p+1),_=s[2].fromBufferAttribute(u,p+2);r.subVectors(_,x),a.subVectors(v,x),o.crossVectors(r,a).normalize();for(let E=0;E<3;E++){let w=s[E],T=l(w),A=d[T];c.set(0,0,0);for(let y=0,M=A.length;y<M;y++){let D=A[y];o.dot(D)>t&&c.add(D)}c.normalize(),m.setXYZ(p+E,c.x,c.y,c.z)}}return h.setAttribute("normal",m),h}var Fi=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dl(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Ul(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Fl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Il(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new Cl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new ql(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ii.extractUrlBase(e);a=Ii.resolveURL(l,this.path)}else a=Ii.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Fr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jd){try{a[ot.KHR_BINARY_GLTF]=new Xl(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $l(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new Pl;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new jl(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new Yl;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new Kl;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function wv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cl=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new j(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ot);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Di(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Tn(h),l.distance=u;break;case"spot":l=new eo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Pl=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return dt}extendParams(e,t,n){let s=[];e.color=new j(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ot),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ye))}return Promise.all(s)}},Ll=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Dl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(o,o)}return Promise.all(r)}},Il=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Ul=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new j(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ot)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ye)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Nl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Fl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new j().setRGB(o[0],o[1],o[2],Ot),Promise.all(r)}},Ol=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Hl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new j().setRGB(o[0],o[1],o[2],Ot),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ye)),Promise.all(r)}},Bl=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},kl=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},zl=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Vl=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gl=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wl=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},ql=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Sn.TRIANGLES&&l.mode!==Sn.TRIANGLE_STRIP&&l.mode!==Sn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let b=new Ve,g=new R,p=new We,v=new R(1,1,1),x=new Un(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,b.compose(g,p,v));for(let _ in c)if(_==="_COLOR_0"){let E=c[_];x.instanceColor=new ri(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);pt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},jd="glTF",kr=12,Gd={JSON:1313821514,BIN:5130562},Xl=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-kr,r=new DataView(e,kr),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Gd.JSON){let l=new Uint8Array(e,kr+a,o);this.content=n.decode(l)}else if(c===Gd.BIN){let l=kr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Zl[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zl[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=$s[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(f)},o,l,Ot,d)})})}},Yl=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kl=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},fo=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,v=1-g,x=p-d+u;for(let _=0;_!==o;_++){let E=a[b+_+o],w=a[b+_+c]*h,T=a[m+_+o],A=a[m+_]*h;r[_]=v*E+x*w+g*T+p*A}return r}},Tv=new We,Jl=class extends fo{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Tv.fromArray(r).normalize().toArray(r),r}},Sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wd={9728:Lt,9729:Kt,9984:Pa,9985:ml,9986:xr,9987:wi},qd={33071:gn,33648:Tr,10497:Zi},Sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sv={CUBICSPLINE:void 0,LINEAR:Qi,STEP:Bs},Al={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Av(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),i.DefaultMaterial}function ss(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Cv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pv(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rl(t.attributes):e=i.indices+":"+Rl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Rl(i.targets[n]);return e}function Rl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ql(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Dv=new Ve,$l=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new hi(this.options.manager):this.textureLoader=new no(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ss(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ii.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Sl[s.type],o=$s[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new it(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Sl[s.type],l=$s[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(b=new l(o,p*f,s.count*f/h),x=new Gs(b,f/h),t.cache.add(v,x)),g=new ts(x,c,d%f/h,m)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),g=new it(b,c,m);if(s.sparse!==void 0){let p=Sl.SCALAR,v=$s[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new v(a[1],x,s.sparse.count*p),w=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new it(g.array.slice(),g.itemSize,g.normalized));for(let T=0,A=E.length;T<A;T++){let y=E[T];if(g.setX(y,w[T*c]),c>=2&&g.setY(y,w[T*c+1]),c>=3&&g.setZ(y,w[T*c+2]),c>=4&&g.setW(y,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wd[d.magFilter]||Kt,h.minFilter=Wd[d.minFilter]||wi,h.wrapS=qd[d.wrapS]||Zi,h.wrapT=qd[d.wrapT]||Zi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){let g=new Xt(b);g.needsUpdate=!0,d(g)}),t.load(Ii.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),u.userData.mimeType=a.mimeType||Lv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ai,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new is,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ri}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let u=s[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new j(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ot),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ye)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=qt);let h=r.alphaMode||Al.OPAQUE;if(h===Al.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Al.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==dt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==dt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==dt){let u=r.emissiveFactor;o.emissive=new j().setRGB(u[0],u[1],u[2],Ot)}return r.emissiveTexture!==void 0&&a!==dt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ye)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&ss(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Xd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Pv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Xd(new at,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Av(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,v=l[f];if(g.mode===Sn.TRIANGLES||g.mode===Sn.TRIANGLE_STRIP||g.mode===Sn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Si(b,v):new Me(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Sn.TRIANGLE_STRIP?p.geometry=Tl(p.geometry,ao):g.mode===Sn.TRIANGLE_FAN&&(p.geometry=Tl(p.geometry,Hr));else if(g.mode===Sn.LINES)p=new qs(b,v);else if(g.mode===Sn.LINE_STRIP)p=new Ws(b,v);else if(g.mode===Sn.LINE_LOOP)p=new ja(b,v);else if(g.mode===Sn.POINTS)p=new ai(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ni(p,r),g.extensions&&ss(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ss(s,u[0],r),u[0];let d=new vt;r.extensions&&ss(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mt(yt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],b=f.target,g=b.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let _=d[v],E=f[v],w=m[v],T=b[v],A=g[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let y=n._createAnimationTracks(_,E,w,T,A);if(y)for(let M=0;M<y.length;M++)p.push(y[M])}return new Ks(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Dv)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Cr:l.length>1?h=new vt:l.length===1?h=l[0]:h=new pt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&ss(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&ss(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof en||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ui[r.path]===Ui.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ui[r.path]){case Ui.weights:l=oi;break;case Ui.rotation:l=qn;break;case Ui.position:case Ui.scale:l=ci;break;default:switch(n.itemSize){case 1:l=oi;break;case 2:case 3:default:l=ci;break}break}let h=s.interpolation!==void 0?Sv[s.interpolation]:Qi,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Ui[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ql(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qn?Jl:fo;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Iv(i,e,t){let n=e.attributes,s=new Ge;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=Ql($s[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=Ql($s[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new cn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Xd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Zl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ni(i,e),Iv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Rv(i,e.targets,t):i})}var po=function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),x=0;x<p.length;++x){var _=p.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var E=0,x=0;x<p.length;++x)v[E++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,E)}function c(p,v,x,_,E,w){var T=r.exports.sbrk,A=x+3&-4,y=T(A*_),M=T(E.length),D=new Uint8Array(r.exports.memory.buffer);D.set(E,M);var N=p(y,x,_,M,E.length);if(N==0&&w&&w(y,A,_),v.set(D.subarray(y,y+x*_)),T(y-T(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),E=0;E<p;++E)u[E]=f(_);URL.revokeObjectURL(_)}function b(p,v,x,_,E){for(var w=u[0],T=1;T<u.length;++T)u[T].pending<w.pending&&(w=u[T]);return new Promise(function(A,y){var M=new Uint8Array(x),D=d++;w.pending+=p,w.requests[D]={resolve:A,reject:y},w.object.postMessage({id:D,count:p,size:v,source:M,mode:_,filter:E},[M.buffer])})}function g(p){a.then(function(){var v=p.data;try{var x=new Uint8Array(v.count*v.size);c(r.exports[v.mode],x,v.count,v.size,v.source,r.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,x,_,E){c(r.exports.meshopt_decodeVertexBuffer,p,v,x,_,r.exports[l[E]])},decodeIndexBuffer:function(p,v,x,_){c(r.exports.meshopt_decodeIndexBuffer,p,v,x,_)},decodeIndexSequence:function(p,v,x,_){c(r.exports.meshopt_decodeIndexSequence,p,v,x,_)},decodeGltfBuffer:function(p,v,x,_,E,w){c(r.exports[h[E]],p,v,x,_,r.exports[l[w]])},decodeGltfBufferAsync:function(p,v,x,_,E){return u.length>0?b(p,v,x,h[_],l[E]):a.then(function(){var w=new Uint8Array(p*v);return c(r.exports[h[_]],w,p,v,x,r.exports[l[E]]),w})}}}();function mo(i){let e=new Map,t=new Map,n=i.clone();return Yd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Yd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Yd(i.children[n],e.children[n],t)}var Jd=new Fi().setMeshoptDecoder(po),Nv,Fv=async()=>{let i=document.querySelector("meta[name=assets][content=glb]")?await fetch("people/Xbot.glb").catch(()=>null):null;if(i?.ok&&!/html/.test(i.headers.get("content-type")||""))return i.arrayBuffer();let{glb:e}=await(await fetch("people/Xbot.json")).json();return Uint8Array.from(atob(e),t=>t.charCodeAt(0)).buffer},Ov=()=>Nv||(Nv=Fv().then(i=>new Promise((e,t)=>Jd.parse(i,"",e,t)))),er=(i,e)=>{let t;return i.traverse(n=>{n.isBone&&n.name.replace(/[:_]/g,"").endsWith(e)&&!t&&(t=n)}),t},lt=(i,e,t=0,n=0,s=0)=>{let r=er(i,e);r&&(r.rotation.x+=t,r.rotation.y+=n,r.rotation.z+=s)},bo={stand:{clip:"idle",t:0},walk:{clip:"walk",t:.25},run:{clip:"run",t:.2},sit:{clip:"idle",t:0,f:i=>{["Left","Right"].forEach(e=>{lt(i,e+"UpLeg",-1.57),lt(i,e+"Leg",1.57)}),lt(i,"LeftArm",-.35),lt(i,"RightArm",-.35),lt(i,"LeftForeArm",0,0,-.5),lt(i,"RightForeArm",0,0,.5)}},sitTalk:{clip:"idle",t:0,f:i=>{bo.sit.f(i),lt(i,"Spine",.15),lt(i,"LeftForeArm",0,0,-.6),lt(i,"RightForeArm",0,0,.6)}},floorCheer:{clip:"idle",t:0,f:i=>{["Left","Right"].forEach(e=>{lt(i,e+"UpLeg",-1.45),lt(i,e+"Leg",.25)}),lt(i,"LeftArm",.75,0,-.25),lt(i,"RightArm",.75,0,.25),lt(i,"Spine",-.22),lt(i,"Head",.2)}},umbrella:{clip:"idle",t:0,f:i=>{lt(i,"RightArm",-.8,0,-.25),lt(i,"RightForeArm",0,1.7)}},carry:{clip:"walk",t:.25,f:i=>{lt(i,"RightArm",-.95),lt(i,"LeftArm",-.95),lt(i,"RightForeArm",0,.65),lt(i,"LeftForeArm",0,-.65),lt(i,"Spine",-.12)}},lean:{clip:"idle",t:0,f:i=>{lt(i,"Spine",.55),lt(i,"Spine1",.25),lt(i,"LeftArm",-.6),lt(i,"RightArm",-.6)}},dance:{clip:"idle",t:0,f:i=>{lt(i,"LeftArm",-1,0,.2),lt(i,"RightArm",-1,0,-.2),lt(i,"LeftForeArm",0,0,-.9),lt(i,"RightForeArm",0,0,.9),lt(i,"Head",.12)}},carried:{clip:"idle",t:0,f:i=>{bo.sit.f(i),lt(i,"LeftArm",-1.6,0,-.4),lt(i,"LeftForeArm",0,-1.2),lt(i,"RightArm",-.3),lt(i,"Head",-.25)},lean:-1.05}},tr={},eh=0;async function di(i="stand",e=1.75){if(zv)return th(i,e);let t=i+e;if(tr[t])return tr[t];let n=await Ov(),s=mo(n.scene),r=bo[i]||bo.stand,a=n.animations.find(d=>d.name===r.clip)||n.animations[0],o=new io(s);if(o.clipAction(a).play(),o.setTime(r.t*a.duration),r.f?.(s),s.updateMatrixWorld(!0),Hv){let d=kv(s),f=d.__hands;return delete d.__hands,Kd(d,r,i,e,t,f)}let l={},h=new R,u={R:er(s,"RightHand")?.getWorldPosition(new R),L:er(s,"LeftHand")?.getWorldPosition(new R)};return s.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position,m=new Float32Array(f.count*3);for(let g=0;g<f.count;g++)h.fromBufferAttribute(f,g),d.applyBoneTransform(g,h),h.applyMatrix4(d.matrixWorld),m.set([h.x,h.y,h.z],g*3);let b=new at;b.setAttribute("position",new it(m,3)),d.geometry.index&&b.setIndex(d.geometry.index.clone()),l[/Joint/i.test(d.name)?"joints":"surface"]=b}),Kd(l,r,i,e,t,u)}async function Kd(i,e,t,n,s,r={}){let a=new Ge;Object.values(i).forEach(u=>{u.computeBoundingBox(),a.union(u.boundingBox)});let o=a.getSize(new R);t==="stand"?eh=o.y:eh||await di("stand",n);let c=n/(eh||o.y),l=new R(-(a.min.x+a.max.x)/2,-a.min.y,-(a.min.z+a.max.z)/2),h=new Ve().makeRotationX(e.lean||0);for(let u in i){let d=i[u];d.translate(l.x,l.y,l.z),d.scale(c,c,c),e.lean&&d.rotateX(e.lean),u!=="face"&&(i[u]=uo(d,Math.PI/3))}i.hands={};for(let u in r)r[u]&&(i.hands[u]=r[u].clone().add(l).multiplyScalar(c).applyMatrix4(h));return tr[s]=i,i}var Hv=!1,Bv=(i,e)=>er(i,e)?.getWorldPosition(new R);function go(i,e,t,n=t){let s=i.distanceTo(e),r=new Wn(n,t,Math.max(.001,s),14,1,!0),a=new bn(t,14,10),o=new bn(n,14,10);a.translate(0,-s/2,0),o.translate(0,s/2,0);let c=Xn([r,a,o].map(h=>h.toNonIndexed())),l=new We().setFromUnitVectors(new R(0,1,0),e.clone().sub(i).normalize());return c.applyQuaternion(l),c.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2),c}function ui(i,e,t,n,s){let r=new bn(1,24,18).toNonIndexed();return r.scale(e,t,n),s&&r.applyQuaternion(s),r.translate(i.x,i.y,i.z),r}function kv(i){let e=E=>Bv(i,E),t=e("Hips"),n=e("Spine"),s=e("Spine2"),r=e("Neck"),a=e("Head"),o=t.distanceTo(a),c=er(i,"Head"),l=c.getWorldQuaternion(new We),h=er(i,"Spine1").getWorldQuaternion(new We),u=new R(0,0,1).applyQuaternion(h),d=new R(0,0,1).applyQuaternion(l),f=new R(0,1,0).applyQuaternion(l),m=[],b=[];m.push(ui(n.clone().lerp(s,.25).addScaledVector(u,o*.05),o*.36,o*.4,o*.3,h)),m.push(ui(n.clone().addScaledVector(u,o*.12).lerp(t,.3),o*.3,o*.26,o*.26,h)),m.push(ui(t,o*.3,o*.2,o*.24,h));let g=a.clone().addScaledVector(f,o*.17);m.push(ui(g,o*.26,o*.27,o*.25,l));for(let E of["Left","Right"]){let w=e(E+"Arm"),T=e(E+"ForeArm"),A=e(E+"Hand"),y=e(E+"UpLeg"),M=e(E+"Leg"),D=e(E+"Foot"),N=e(E+"ToeBase")||D;m.push(go(w,T,o*.11,o*.095),go(T,A,o*.095,o*.085),go(y,M,o*.16,o*.13),go(M,D,o*.13,o*.1)),m.push(ui(A.clone().lerp(T,-.35),o*.09,o*.1,o*.08)),m.push(ui(D.clone().lerp(N,.55).setY(D.y-o*.05),o*.1,o*.07,o*.16,new We().setFromUnitVectors(new R(0,0,1),N.clone().sub(D).setY(0).normalize()))),b.push(ui(T,o*.1,o*.1,o*.1),ui(M,o*.14,o*.14,o*.14),ui(w,o*.12,o*.12,o*.12))}let p=new Bt(o*.42,o*.42);p.lookAt(d);let v=g.clone().addScaledVector(d,o*.245).addScaledVector(f,-o*.02);p.applyQuaternion(new We().setFromRotationMatrix(new Ve().lookAt(new R,d,f)).multiply(new We().setFromAxisAngle(new R(0,1,0),Math.PI))),p.translate(v.x,v.y,v.z);let x={R:e("RightHand"),L:e("LeftHand")},_={surface:Xn(m.map(E=>(E.deleteAttribute("uv"),E))),joints:Xn(b.map(E=>(E.deleteAttribute("uv"),E))),face:p};return _.__hands=x,_}var zv=!0,Vv,Zd=()=>Vv||(Vv=(async()=>{let i=null;try{let e=await fetch("people/dummy.glb?v=mno2");e.ok&&!/html/.test(e.headers.get("content-type")||"")&&(i=await e.arrayBuffer())}catch{}if(!i){let{glb:e}=await(await fetch("people/dummy.json")).json();i=Uint8Array.from(atob(e),t=>t.charCodeAt(0)).buffer}return new Promise((e,t)=>Jd.parse(i,"",e,t))})()),At=1.5,Xy=[["LeftArm",0,0,-1.08,At],["RightArm",0,0,1.08,-At]],xo={stand:[["LeftArm",0,0,-.84,At],["RightArm",0,0,.84,-At],["Head",.1]],walk:[["LeftArm",.3,0,-1.08,At],["RightArm",-.3,0,1.08,-At],["LeftUpLeg",-.45],["RightUpLeg",.35],["LeftLeg",.3],["Head",.15]],run:[["LeftArm",.7,0,-1.15,At],["RightArm",-.7,0,1.15,-At],["LeftUpLeg",-.8],["RightUpLeg",.5],["LeftLeg",.5],["RightLeg",.9],["Spine",.25]],sit:[["LeftUpLeg",-1.45],["RightUpLeg",-1.45],["LeftLeg",1.45],["RightLeg",1.45],["LeftArm",.4,0,-1.2,At],["RightArm",.4,0,1.2,-At],["LeftForeArm",0,.9],["RightForeArm",0,-.9],["Head",.25]],sitTalk:[["LeftUpLeg",-1.45],["RightUpLeg",-1.45],["LeftLeg",1.45],["RightLeg",1.45],["LeftArm",.5,0,-1.15,At],["RightArm",.5,0,1.15,-At],["LeftForeArm",0,1.1],["RightForeArm",0,-1.1],["Head",.1]],floorCheer:[["LeftUpLeg",-1.5],["RightUpLeg",-1.5],["LeftArm",0,0,-1.1,At],["RightArm",0,0,1.1,-At],["Head",.15],["Spine",-.15]],umbrella:[["LeftArm",0,0,-1.08,At],["RightArm",0,0,.75],["RightForeArm",0,0,-1.75],["Head",.15]],lean:[["LeftArm",0,.9,-1.25],["RightArm",0,-.9,1.25],["Spine",.45],["Spine01",.25],["Head",.3]],dance:[["LeftArm",1,0,-.95],["RightArm",1,0,.95],["LeftForeArm",0,1],["RightForeArm",0,-1],["Head",.3]],carry:[["LeftArm",.9,0,-1.25],["RightArm",.9,0,1.25],["LeftForeArm",0,.6],["RightForeArm",0,-.6],["Spine",-.1],["LeftUpLeg",-.3],["RightUpLeg",.2]],m0:[["LeftArm",0,-.6,-.2],["RightArm",0,.6,.2],["LeftForeArm",0,0,2],["RightForeArm",0,0,-2],["Head",.15]],m1:[["LeftArm",0,0,-1,At],["RightArm",0,0,1,-At],["Head",0,.6,0],["Spine",0,.2,0]],m2:[["LeftArm",.6,0,.2],["RightArm",.6,0,-.2],["LeftForeArm",0,0,2.2],["RightForeArm",0,0,-2.2],["Head",.15]],m3:[["LeftArm",0,0,-.6,At],["RightArm",0,0,.6,-At],["LeftForeArm",0,0,.6],["RightForeArm",0,0,-.6],["Head",-.1]],m4:[["LeftArm",0,0,-1.08,At],["RightArm",0,0,.9],["RightForeArm",0,0,-2],["Head",-.1]],m5:[["LeftArm",0,0,-1.08,At],["RightArm",0,0,.85],["RightForeArm",0,0,-2.1],["Head",-.15]],wave:[["LeftArm",0,0,-.9,At],["RightArm",0,0,-.72],["Head",.05]],carried:[["LeftUpLeg",-1.45],["RightUpLeg",-1.45],["LeftLeg",1.3],["RightLeg",1.3],["LeftArm",.9,0,-.6],["RightArm",0,0,1.2],["Head",-.2]]},Gv={carried:-1.05};async function th(i,e){let t="d"+i+e;if(tr[t])return tr[t];let n=await Zd(),s=mo(n.scene),r=f=>{let m;return s.traverse(b=>{b.isBone&&!m&&b.name===f&&(m=b)}),m};for(let[f,m=0,b=0,g=0,p=0]of xo[i]||xo.stand){let v=r(f);v&&(v.rotation.x+=m,v.rotation.y+=b,v.rotation.z+=g,p&&v.quaternion.multiply(new We().setFromAxisAngle(new R(0,1,0),p)))}s.updateMatrixWorld(!0);let a,o,c=new R;s.traverse(f=>{if(!f.isSkinnedMesh||a)return;let m=f.geometry.attributes.position,b=new Float32Array(m.count*3);for(let g=0;g<m.count;g++)c.fromBufferAttribute(m,g),f.applyBoneTransform(g,c),c.applyMatrix4(f.matrixWorld),b.set([c.x,c.y,c.z],g*3);a=new at,a.setAttribute("position",new it(b,3)),f.geometry.attributes.uv&&a.setAttribute("uv",f.geometry.attributes.uv.clone()),f.geometry.index&&a.setIndex(f.geometry.index.clone()),o=f.material.map||null});let l={lean:Gv[i]||0},h=f=>r(f)?.getWorldPosition(new R),u={head:h("head_end")||h("Head"),neck:h("neck")||h("Head"),headC:h("Head"),hips:h("Hips"),footL:h("LeftFoot"),footR:h("RightFoot"),toeL:h("LeftToeBase")||h("LeftToe_End"),toeR:h("RightToeBase")||h("RightToe_End")},d=await Wv({surface:a},l,i,e*.82,t,{R:h("RightHand"),L:h("LeftHand")},u);return d.map=o,d}async function Wv(i,e,t,n,s,r,a){let o=i.surface;o.computeBoundingBox();let c=o.boundingBox.clone(),l=c.getSize(new R);t==="stand"?zr=l.y:zr||await th("stand",n/.82);let h=n/(zr||l.y),u=new R(-(c.min.x+c.max.x)/2,-c.min.y,-(c.min.z+c.max.z)/2),d=new Ve().makeRotationX(e.lean||0);o.translate(u.x,u.y,u.z),o.scale(h,h,h),e.lean&&o.rotateX(e.lean),o.computeVertexNormals();let f=m=>m?m.clone().add(u).multiplyScalar(h).applyMatrix4(d):null;i.hands={};for(let m in r)r[m]&&(i.hands[m]=f(r[m]));i.anchors={};for(let m in a)i.anchors[m]=f(a[m]);return i.scale=h,tr[s]=i,i}var zr=0,qv=["Head","Spine","LeftArm","RightArm","LeftForeArm","RightForeArm","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg"];async function vo(i="carried",e=1.74){zr||await th("stand",e);let t=await Zd(),n=mo(t.scene),s=d=>{let f;return n.traverse(m=>{m.isBone&&!f&&m.name===d&&(f=m)}),f};for(let[d,f=0,m=0,b=0,g=0]of xo[i]||xo.stand){let p=s(d);p&&(p.rotation.x+=f,p.rotation.y+=m,p.rotation.z+=b,g&&p.quaternion.multiply(new We().setFromAxisAngle(new R(0,1,0),g)))}n.updateMatrixWorld(!0);let r=new Ge().setFromObject(n),a=e*.82/zr,o=r.getCenter(new R),c=new vt;c.add(n),n.position.sub(o);let l=new vt;l.add(c),c.scale.setScalar(a);let h={};qv.forEach(d=>{let f=s(d);f&&(h[d]={b:f,r0:f.rotation.clone(),a:new Ce,v:new Ce})});let u=null;return n.traverse(d=>{d.isSkinnedMesh&&!u&&(u=d)}),{root:l,bones:h,mesh:u,map:u?.material?.map||null}}var nr={white:"#ffffff",pink:"#f7d6de",mint:"#d4eedc",butter:"#f5e3b5",sky:"#d4e0f7",lilac:"#e4d6f4",peach:"#fbd5bf"},Qd={cap:{at:"head",size:2.7,unit:"r",off:[0,.78,.2],rot:[-.12,0,0],col:"#0b8fc4"},party:{at:"head",size:1.35,unit:"r",off:[.15,1.12,0],rot:[0,0,-.25],col:"#0b8fc4"},bow:{at:"head",size:1.05,unit:"r",off:[.5,.78,.15],rot:[0,0,-.45],col:"#0b8fc4"},tie:{at:"neck",size:.34,unit:"m",off:[0,-.2,.15],rot:[0,0,0],col:"#0b8fc4"}},Xv="akaiTwin3",ir=()=>{let i=null;try{i=JSON.parse(localStorage.getItem(Xv)||"null")}catch{}let e=Object.assign({head:"cap",body:"white"},i||{});return nr[e.body]||(e.body="white"),e};var jv=new Fi,nh={},Yv=i=>nh[i]||(nh[i]=new Promise(e=>jv.load(`people/wear/${i}.glb?v=2`,t=>{let n=[];t.scene.updateMatrixWorld(!0),t.scene.traverse(o=>{o.isMesh&&n.push(o)});let s=new Ge;n.forEach(o=>s.expandByObject(o));let r=s.getCenter(new R),a=1/Math.max(...s.getSize(new R).toArray());e(n.map(o=>{let c=o.geometry.clone().applyMatrix4(o.matrixWorld);return c.translate(-r.x,-r.y,-r.z),c.scale(a,a,a),c.computeVertexNormals(),{geo:c,map:o.material?.map||null,color:o.material?.color||new j("#0b8fc4")}}))},void 0,()=>e(null)))),Kv=async(i,e,t)=>{let n=await Yv(i);if(!n)return null;let s=new vt;return n.forEach(r=>{let a=new Me(r.geo,e(null,new j(Qd[i]?.col||"#0b8fc4")));a.castShadow=!0,t&&a.add(new Me(r.geo,t)),s.add(a)}),s};async function Vr(i,e,t,n){let s=await Kv(i,t,n);if(!s)return[];let r=Qd[i],a=[],o=(c,l=0)=>{let h=s.clone(!0),u=r.unit==="r"?r.size*e.r:r.size;h.scale.setScalar(u),h.rotation.set(r.rot[0],r.rot[1]+l,r.rot[2]);let d=r.unit==="r"?e.r:1;return h.position.copy(c).add(new R(r.off[0]*d,r.off[1]*d,r.off[2]*d)),h};return r.at==="head"?a.push(o(e.c)):r.at==="neck"?a.push(o(e.neck)):r.at==="feet"&&(e.feet||[]).forEach(c=>a.push(o(c.p))),a}var yo=(i,e,t)=>{let n=i.distanceTo(e);return{c:i.clone().lerp(e,.53),r:n*.59,neck:t.clone()}};var Ft=matchMedia("(max-width: 820px)").matches,rf=matchMedia("(prefers-reduced-motion: reduce)").matches,t_=window.AKAI_LITE?1:Math.min(devicePixelRatio||1,Ft?1.25:1.5),as={value:0},Ke=new es({antialias:!0,alpha:!1,powerPreference:"high-performance"});Ke.setPixelRatio(1);Ke.outputColorSpace=Ye;Ke.shadowMap.enabled=!0;Ke.shadowMap.type=so;Ke.localClippingEnabled=!0;Ke.setSize(4,4,!1);var af=new Fi().setMeshoptDecoder(po),Wr=new Pr(new Uint8Array([0,255]),2,1,bl);Wr.minFilter=Wr.magFilter=Lt;Wr.needsUpdate=!0;function gt(i,e,t){let n=new Nr({color:i,gradientMap:Wr});return n.userData.shade=new j(e),n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uRim:t.U.rim,uSunV:t.U.sunV,uSunC:t.U.sunC,uShade:{value:n.userData.shade},uTexShade:{get value(){return n.userData.texShade?1:0}},uHaze:t.U.haze,uHazeR:t.U.hazeR}),s.fragmentShader=`uniform vec3 uRim, uSunV, uSunC, uShade, uHaze, uHazeR; uniform float uTexShade;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float sunE = dot(diffuseColor.rgb * uSunC, vec3(1.0)) * RECIPROCAL_PI + 1e-4;
      float lit = step(0.5, dot(reflectedLight.directDiffuse, vec3(1.0)) / sunE);
      vec3 litC = diffuseColor.rgb * mix(vec3(1.0), uSunC, 0.35);
      float mapF = dot(diffuseColor.rgb, vec3(1.0)) / max(1e-4, dot(diffuse, vec3(1.0))); /* a texture (the dummy's eyes) shows in the shade too */
      vec3 col = mix(mix(uShade * mapF, diffuseColor.rgb * 0.74, uTexShade), litC, lit);
      float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
      col = mix(col, uRim, step(0.62, fr) * step(-0.05, dot(normal, normalize(uSunV))) * 0.85);
      col = mix(col, uHaze, smoothstep(uHazeR.x, uHazeR.y, length(vViewPosition)) * uHazeR.z); // air between us and far things
      outgoingLight = col;
      #include <opaque_fragment>`)},n}function Jv(i,e){let t=new Nr({color:16777215,vertexColors:!0,gradientMap:Wr,side:qt});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{uRim:i.U.rim,uSunV:i.U.sunV,uSunC:i.U.sunC,uMul:{value:e},uHaze:i.U.haze,uHazeR:i.U.hazeR}),n.fragmentShader=`uniform vec3 uRim, uSunV, uSunC, uMul, uHaze, uHazeR;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
      float sunE = dot(diffuseColor.rgb * uSunC, vec3(1.0)) * RECIPROCAL_PI + 1e-4;
      float lit = step(0.5, dot(reflectedLight.directDiffuse, vec3(1.0)) / sunE);
      vec3 col = mix(diffuseColor.rgb * uMul, diffuseColor.rgb * mix(vec3(1.0), uSunC, 0.35), lit);
      col = mix(col, uHaze, smoothstep(uHazeR.x, uHazeR.y, length(vViewPosition)) * uHazeR.z);
      outgoingLight = col;
      #include <opaque_fragment>`)},t}function rr(i,e){let t=new dt({color:i,side:Nt});return t.onBeforeCompile=n=>{n.uniforms.uBoil=as,n.vertexShader=`uniform float uBoil;
`+n.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      #ifdef USE_SKINNING
      vec3 sN = normalMatrix * objectNormal, bN = normalMatrix * normal; /* the posed normal: the bind-pose one (T-pose) pushed lowered arms along their length, so arms had no ink */
      float sl = dot(sN, sN); vec3 nV = (sl > 1e-8 && sl < 1e8) ? sN * inversesqrt(sl) : normalize(bN); /* WebKit can hand back a degenerate skinned normal: fall back instead of collapsing the hull */
      #else
      vec3 nV = normalize(normalMatrix * normal);
      #endif
      float wob = 0.85 + 0.22 * sin(uBoil * 2.3 + dot(position, vec3(3.1, 2.7, 1.9)));
      mvPosition.xyz += nV * (${e.toFixed(5)} * wob * max(-mvPosition.z, 0.5));
      gl_Position = projectionMatrix * mvPosition;`)},t}var Zv=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");[[64,.14],[40,.3],[22,.7]].forEach(([n,s])=>{e.fillStyle=`rgba(255,255,255,${s})`,e.beginPath(),e.arc(64,64,n,0,7),e.fill()});let t=new jt(i);return t.colorSpace=Ye,t})();function Eo(i,e,t,n){let s=new ns(new Ti({map:Zv,color:n,transparent:!0,blending:Dn,depthWrite:!1,opacity:.28}));return s.position.copy(e),s.scale.setScalar(t),s.renderOrder=5,i.scene.add(s),s}var of=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let e=i.getContext("2d");return e.fillStyle="#fff",e.beginPath(),e.arc(16,16,12,0,7),e.fill(),new jt(i)})();function Qv(i,e){let t=document.createElement("canvas");t.width=2,t.height=256;let n=new jt(t);return n.colorSpace=Ye,n.userData.paint=(s,r)=>{let a=t.getContext("2d"),o=a.createLinearGradient(0,0,0,256);o.addColorStop(0,s),o.addColorStop(1,r),a.fillStyle=o,a.fillRect(0,0,2,256),n.needsUpdate=!0},n.userData.paint(i,e),n}function ih(i,e){let t=new at;for(let d of["position","normal"]){let f=i.getAttribute(d);if(!f)continue;let m=new Float32Array(f.count*3);for(let b=0;b<f.count;b++)m[b*3]=f.getX(b),m[b*3+1]=f.getY(b),m[b*3+2]=f.getZ(b);t.setAttribute(d,new it(m,3))}if(t.getAttribute("normal")||t.computeVertexNormals(),i.index)t.setIndex(Array.from(i.index.array));else{let d=t.getAttribute("position").count;t.setIndex(Array.from({length:d},(f,m)=>m))}t.applyMatrix4(e);let n=t.getAttribute("position").array,s=t.getAttribute("normal").array,r=t.index.array,a=0,o=0,c=new R,l=new R,h=new R,u=new R;for(let d=0;d<r.length;d+=3)c.fromArray(n,r[d]*3),l.fromArray(n,r[d+1]*3),h.fromArray(n,r[d+2]*3),a+=c.dot(u.copy(l).cross(h));if(a<0)for(let d=0;d<r.length;d+=3){let f=r[d+1];r[d+1]=r[d+2],r[d+2]=f}for(let d=0;d<r.length;d+=3)c.fromArray(n,r[d]*3),l.fromArray(n,r[d+1]*3),h.fromArray(n,r[d+2]*3),u.subVectors(l,c).cross(h.sub(c)),o+=u.x*s[r[d]*3]+u.y*s[r[d]*3+1]+u.z*s[r[d]*3+2];if(o<0)for(let d=0;d<s.length;d++)s[d]=-s[d];return t}var sh=i=>uo(i,Math.PI/5),rh={},cf=i=>rh[i]||(rh[i]=(()=>{let e=[-1,1].map(t=>new bn(i,12,10).scale(1.25,.85,.6).translate(t*i*1.05,0,0).toNonIndexed());return e.push(new bn(i*.42,10,8).toNonIndexed()),e.forEach(t=>t.deleteAttribute("uv")),Xn(e)})()),$d=new WeakMap,ah=new Map;function Yt(i){let e=$d.get(i);if(e)return e;let t=new at;return t.setAttribute("position",i.getAttribute("position")),i.index&&t.setIndex(i.index),e=Vd(t,1e-4),e.computeVertexNormals(),$d.set(i,e),e}function _o(i){i.computeBoundingBox();let e=i.boundingBox.getSize(new R).toArray().sort((t,n)=>t-n);return e[0]<e[2]*.04||e[2]<.09}var Xe=i=>new Ge().setFromObject(i).getCenter(new R),$v={factory:{sky:["#f1eff6","#dedbe8"],sun:[-.35,1,.55],sunC:"#fffaf2",shadeK:.72,tint:"#b2a6c4",rim:"#ffffff",line:"#3a3446",shadowR:16},"01":{sky:["#0f1230","#2b3266"],sun:[-.5,1,.7],sunC:"#aab6ff",shadeK:.42,tint:"#39407e",rim:"#c9d4ff",line:"#0b0c1f",emit:["warm","cyan"],halos:{warm:[1.6,"#ffc76a"],cyan:[1.2,"#7fe6ff"]},maxHalos:6},"02":{sky:["#0d1124","#1a2140"],sun:[.8,.9,.4],sunC:"#8ea6ff",shadeK:.5,tint:"#2c3466",rim:"#9fd8ff",line:"#0a0c1c",emit:["cyan"],halos:{cyan:[.18,"#5ee6ff"]},emitK:1.7,dust:"#bcd7ff"},"03":{sky:["#f2f2f5","#d9d9e2"],sun:[.4,1,.8],sunC:"#ffffff",shadeK:.78,tint:"#b9b5d8",rim:"#ffffff",line:"#3b3a52",emit:["cyan","red"],halos:{red:[.25,"#ff4b3e"]},emitK:1.15,include:{id:"17",node:"Character",on:"Scanner platform"}},"04":{sky:["#3f7fe0","#a9cdf5"],sun:[.6,1,.5],sunC:"#ffffff",shadeK:.64,tint:"#8a84c8",rim:"#ffffff",line:"#2c2c48",haze:.12,shadowR:16},"05":{sky:["#efede7","#dcd9d0"],sun:[-.6,1,.6],sunC:"#fff7ec",shadeK:.72,tint:"#b2a6c4",rim:"#ffffff",line:"#3a3446"},"06":{sky:["#242c3d","#4a5670"],sun:[-.4,1,.5],sunC:"#c2d0ea",shadeK:.5,tint:"#38445f",rim:"#d5e6ff",line:"#11151f",emit:["cyan","warm","ivory"],halos:{cyan:[1.4,"#6fe2ff"],ivory:[1.3,"#e8f2ff"]},maxHalos:6},"07":{sky:["#f6e3c3","#e9cfa6"],sun:[-.9,.8,.5],sunC:"#ffe0b0",shadeK:.68,tint:"#b88a83",rim:"#fff3dc",line:"#3b2a26",emit:["warm"],halos:{warm:[.6,"#ffd27a"]},dust:"#fff0cf"},"08":{sky:["#cfe3e2","#f2e7d2"],sun:[.5,.9,.6],sunC:"#fff2e2",shadeK:.62,tint:"#8b8aa8",rim:"#ffffff",line:"#2a2836",emit:["red"],haze:.18},"09":{sky:["#0b1230","#16204a"],sun:[-.9,.55,.35],sunC:"#ffbe6e",shadeK:.4,tint:"#1f2a5a",rim:"#ffd59a",line:"#080b1c",emit:["warm"],halos:{warm:[.55,"#ffc06a"]},maxHalos:1,dust:"#ffd59a"},10:{sky:["#d9895a","#f0b27e"],sun:[.6,.8,.2],sunC:"#ffcf96",shadeK:.62,tint:"#8f5a5a",rim:"#ffe6c2",line:"#3a2020",emit:["warm"],halos:{warm:[.9,"#ffcf7a"]}},11:{sky:["#a9a8a6","#d6d3cd"],sun:[-.5,1,.4],sunC:"#f6efe6",shadeK:.66,tint:"#8f8aa0",rim:"#ffffff",line:"#2f2c34",emit:["warm"],halos:{warm:[.5,"#ffe2a0"]}},12:{sky:["#a98ac4","#f7a46a"],sun:[-.6,.35,-.8],sunC:"#ffb27a",shadeK:.6,tint:"#7a5f9c",rim:"#ffd2a8",line:"#2c2140"},13:{sky:["#0e1a3a","#1e2c58"],sun:[.5,.9,.7],sunC:"#ffc27e",shadeK:.5,tint:"#5a2f3a",rim:"#ffd9a6",line:"#1d0f12",emit:["warm","red"],halos:{warm:[.55,"#ffc46e"],red:[.5,"#ff6a7a"]},maxHalos:10},14:{sky:["#090b18","#141a33"],sun:[.3,1,.6],sunC:"#7f93d9",shadeK:.45,tint:"#1b2350",rim:"#9fdcff",line:"#06070f",emit:["cyan","red"],halos:{cyan:[.12,"#6fe6ff"]},maxHalos:1,emitK:1.6},17:{sky:["#ececf0","#d8d8e0"],sun:[.5,1,.9],sunC:"#ffffff",shadeK:.78,tint:"#b6b1d4",rim:"#ffffff",line:"#3a3550",emit:["red"]},21:{sky:["#9fb5d3","#d4dfec"],sun:[.2,1,.4],sunC:"#f4f8ff",shadeK:.7,tint:"#8094b6",rim:"#ffffff",line:"#2a3348",emit:["cyan","red"],glass:["glass"]}},ey={"03":/^Scan ring|^Status light$/,"04":/^(Cloud lobe|Seated copy)/,"05":/^Date partner/,"06":/^(Red umbrella|Partner left|Umbrella holder|Vending machine)$/,"07":/^(Bare bulb|Bare bulb cable|Bulb socket|Floor seated (man|woman))$/,"08":/^(Faceted meteor|Chunky meteor smoke|Floating debris|Man carrying partner|Carried woman|Avenue block)/,"09":/^(Mobile (crossbar|thread)|Hanging mobile star|Parent leaning over crib|Night light)/,10:/^(Older (man|woman)|Hair bun|Kitchen pendant|Kettle)/,11:/^(Airborne leaf|Autumn tree|Alone on left half)/,12:/^(Man|Woman) on parapet$/,13:/^(Man at entrance|Woman at table|Wine glass neon|Table candle)/,14:/^(Screen miniature simulation|Clock colon|Seven segment)/,17:/^Character$/,21:/^(Capsule occupant|Capsule light ring|Capsule glass enclosure)/},oh={},ty=i=>{let e=/woman|partner left|carried|older woman/i.test(i)?"her":/Character|Capsule|Seated copy/.test(i)?"twin":"him";if(oh[e])return oh[e];let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d");n.lineCap="round",n.lineJoin="round",n.fillStyle=e==="her"?"rgba(232,120,130,.45)":"rgba(225,140,140,.32)",[[70,160],[186,160]].forEach(([r,a])=>{n.beginPath(),n.ellipse(r,a,24,13,0,0,7),n.fill()}),n.fillStyle="#16121c",[[88,122],[168,122]].forEach(([r,a])=>{n.beginPath(),n.ellipse(r,a,e==="twin"?15:12,e==="twin"?19:16,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(r-4,a-6,4.5,0,7),n.fill(),n.fillStyle="#16121c"}),n.strokeStyle="#16121c",n.lineWidth=7,n.beginPath(),n.moveTo(64,92),n.quadraticCurveTo(84,92,104,78),n.moveTo(192,92),n.quadraticCurveTo(172,92,152,78),n.stroke(),n.lineWidth=6,n.beginPath(),n.moveTo(112,186),n.quadraticCurveTo(128,176,144,186),n.stroke(),e==="twin"&&(n.fillStyle="rgba(120,180,255,.85)",n.beginPath(),n.ellipse(170,150,5,9,0,0,7),n.fill());let s=new jt(t);return s.colorSpace=Ye,s.anisotropy=4,oh[e]=new dt({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1})},ef=new WeakMap,rs=i=>{if(!i)return null;let e=ef.get(i);if(e)return e;let t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d"),s=1024/2048;return n.fillStyle="#fff",n.fillRect(0,0,1024,1024),i.image&&n.drawImage(i.image,0,0,1024,1024),n.fillStyle="#000",[[229.4,618.5,30,19],[146.4,858.8,22,30]].forEach(([r,a,o,c])=>{n.beginPath(),n.ellipse(r*s,a*s,o*s*1.12,c*s*1.12,0,0,7),n.fill()}),e=new jt(t),e.flipY=i.flipY,e.colorSpace=Ye,e.wrapS=i.wrapS,e.wrapT=i.wrapT,e.channel=i.channel,ef.set(i,e),e},ny=(i,e,t)=>{let n=e.userData.G,s=n?.anchors?.hips;if(!s)return!1;i.seats||(i.seats=[],i.tables=[],i.root.traverse(b=>{if(b.name==="Seat"||b.name==="Stool seat"){let g=new Ge().setFromObject(b);g.isEmpty()||i.seats.push({c:g.getCenter(Z()),top:g.max.y})}if(b.name==="Tabletop"){let g=new Ge().setFromObject(b);g.isEmpty()||i.tables.push(g.getCenter(Z()))}}));let r=(b,g)=>Math.hypot(b.x-g.x,b.z-g.z),a=null,o=1.1;for(let b of i.seats){let g=r(b.c,t);g<o&&!b.taken&&(o=g,a=b)}if(!a)return!1;a.taken=!0;let c=null,l=2.5;for(let b of i.tables){let g=r(b,a.c);g<l&&(l=g,c=b)}c&&(e.rotation.y=Math.atan2(c.x-a.c.x,c.z-a.c.z)),e.updateMatrixWorld(!0);let h=n.surface.attributes.position,u=1/0;for(let b=0;b<h.count;b++){let g=h.getX(b)-s.x,p=h.getZ(b)-s.z;g*g+p*p<.012&&(u=Math.min(u,h.getY(b)))}let d=e.localToWorld(s.clone()),f=e.localToWorld(Z(s.x,isFinite(u)?u:s.y,s.z)),m=c?Z(c.x-a.c.x,0,c.z-a.c.z).normalize():Z();return e.position.x+=a.c.x-d.x+m.x*.04,e.position.z+=a.c.z-d.z+m.z*.04,e.position.y+=a.top-f.y+.01,!0},iy=(i,e,t)=>{let n=e.userData.G,s=n?.anchors?.hips;if(!s)return;e.updateMatrixWorld(!0);let r=n.surface.attributes.position,a=1/0;for(let f=0;f<r.count;f++){let m=r.getX(f)-s.x,b=r.getZ(f)-s.z;m*m+b*b<.012&&(a=Math.min(a,r.getY(f)))}if(!isFinite(a))return;let o=e.localToWorld(s.clone()),c=e.localToWorld(Z(s.x,a,s.z)),l=new Zs(o.clone().add(Z(0,.5,0)),Z(0,-1,0),0,1.6),h=f=>{for(let m=f;m;m=m.parent)if(!m.visible)return!1;return!0},u=[];i.scene.traverse(f=>{f.isMesh&&f.material?.side!==Nt&&h(f)&&!sy(f,t)&&u.push(f)});let d=l.intersectObjects(u,!1)[0];d&&d.point.y-c.y<.6&&d.point.y-c.y>-.3&&(e.position.y+=d.point.y-c.y+.01)},sy=(i,e)=>{for(let t=i;t;t=t.parent)if(t===e)return!0;return!1};async function lf(i,e,t,n,s){let r=ir(),a={...yo(e.headC,e.head,e.neck||e.headC),feet:[e.footL,e.footR].filter(Boolean).map(c=>({p:c}))},o=(c,l)=>{let h=c?new j("#ffffff"):l.clone(),u=gt(h,h.clone().multiplyScalar(t.cfg?.shadeK??.7).multiply(new j(t.cfg?.tint||"#b2a6c4").multiplyScalar(1.6)),t);return c&&(c.colorSpace=Ye,u.map=c),s&&(u.clippingPlanes=[s]),u};for(let c of["head"]){let l=r[c];!l||l==="none"||(await Vr(l,a,o,n)).forEach(h=>i.add(h))}}var tf={"Date partner":"sitTalk","Partner left":"stand","Umbrella holder":"umbrella","Floor seated man":"floorCheer","Floor seated woman":"floorCheer","Man carrying partner":"carry","Carried woman":"carried","Parent leaning over crib":"lean","Older man":"dance","Older woman":"dance","Alone on left half":"sit","Man on parapet":"sit","Woman on parapet":"sit","Man at entrance":"walk","Woman at table":"sit","Capsule occupant":"stand",Character:"stand","Seated copy":"sitTalk"};async function ry(i){let e=i.cfg,t=new j("#ecebf2"),n=new j("#cfcadf"),s=m=>m.clone().multiplyScalar(e.shadeK).multiply(new j(e.tint).multiplyScalar(1.6)),r=gt(t,s(t),i),a=gt(n,s(n),i),o=new j("#dcc6cf"),c=new j("#c3c6df"),l=gt(o,s(o),i),h=gt(c,s(c),i),u=/^(Floor seated woman|Carried woman|Older woman|Woman on parapet|Woman at table|Partner left)$/,d=/^(Floor seated man|Man carrying partner|Older man|Man on parapet|Man at entrance|Umbrella holder)$/;["Hair bun"].flatMap(m=>i.n[m]||[]).forEach(m=>m.visible=!1);for(let m in tf)for(let b of i.n[m]||[]){b.updateMatrixWorld(!0);let g=new Ge().setFromObject(b);if(g.isEmpty())continue;b.traverse(T=>{T.isMesh&&(T.visible=!1)});let p=m==="Character"&&i.clip,v=tf[m],x=async T=>{let A=await di(T,1.74),y=new vt,M=p?r.clone():r,D=p?a.clone():u.test(m)?l:d.test(m)?h:a,N=p?rr(new j(e.line),Ft?.0019:.0015):i.hull;p&&(M.onBeforeCompile=r.onBeforeCompile,D.onBeforeCompile=a.onBeforeCompile,[M,D,N].forEach(O=>O.clippingPlanes=[i.clip]));for(let[O,L]of[["surface",M],["joints",D]]){if(!A[O])continue;let F=new Me(A[O],L);F.castShadow=F.receiveShadow=!0,F.add(new Me(Yt(A[O]),N)),y.add(F)}if(A.map){let O=(d.test(m)||m==="Character")&&i.id!=="04",L=ir(),F=new j(O?nr[L.body]||"#ffffff":u.test(m)?"#f2e6ea":"#ecebf2"),k=gt(F,s(F),i);k.map=rs(A.map),p&&(k.clippingPlanes=[i.clip]),y.children[0].material=k;let Y=A.anchors||{},W=A.scale||1,B=(fe,z,K)=>{if(!K)return;let ce=new Me(fe,gt(new j(z),new j(z).multiplyScalar(.55),i));return ce.position.copy(K),ce.castShadow=!0,ce.add(new Me(Yt(fe),N)),y.add(ce),ce},$=u.test(m),X=d.test(m);if($&&Y.head){let fe=new vt,z=.055;[-1,1].forEach(le=>{let Q=new Me(new bn(z,12,10).scale(1.3,.8,.55),null);Q.position.x=le*z*1.1,fe.add(Q)});let K=Xn(fe.children.map(le=>(le.updateMatrix(),le.geometry.clone().applyMatrix4(le.matrix).toNonIndexed())).concat([new bn(z*.45,10,8).toNonIndexed()]).map(le=>(le.deleteAttribute("uv"),le))),ce=B(K,"#0b8fc4",Y.head.clone().add(new R(.07,-.03,0)));ce&&(ce.rotation.z=-.35)}O&&Y.headC&&Y.head&&await lf(y,Y,i,N,p?i.clip:null)}if(A.face){let O=ty(m);p&&(O.clippingPlanes=[i.clip]);let L=new Me(A.face,O);L.renderOrder=2,y.add(L)}return y.userData.hands=A.hands,y.userData.G=A,y},_=await x(v),E=new Ht().setFromQuaternion(b.getWorldQuaternion(new We),"YXZ").y,w=g.getCenter(new R);if(_.rotation.y=E,_.position.set(w.x,v==="carried"?w.y-.1:g.min.y,w.z),/^sit/.test(v)){_.updateMatrixWorld(!0);let T=new Ge().setFromObject(_).getCenter(Z());_.position.x+=w.x-T.x,_.position.z+=w.z-T.z,ny(i,_,w)||iy(i,_,b)}if(i.scene.add(_),b.attach(_),b.userData.mannequin=_,p){b.userData.alts=[];for(let T=0;T<6;T++){let A=await x("m"+T);A.rotation.y=E,A.position.copy(_.position),A.visible=!1,i.scene.add(A),b.attach(A),b.userData.alts.push(A)}}if(m==="Man at entrance"){let T=await x("sit");T.rotation.y=E,T.position.copy(_.position),i.scene.add(T),b.attach(T),T.visible=!1,b.userData.sitMannequin=T}}}var Jt={N:1,D:2.3,L:26,SD:1.05,beltZ:1.2,beltY:.42,pitZ0:2.15,pitZ1:7.4,pitY:-2.6};function ay(){let i=new vt,e={},t=(x,_)=>e[x]||(e[x]=Object.assign(new Ri({color:_}),{name:x})),n=(x,_,E,w,T,A,y,M)=>{let D=new Me(new ln(E,w,T),_);return D.name=x,D.position.set(A,y,M),i.add(D),D},s=(x,_,E,w,T,A,y,M,D=24)=>{let N=new Me(new Wn(E,w,T,D),_);return N.name=x,N.position.set(A,y,M),i.add(N),N},r=t("floor","#f2f0f6"),a=t("wall","#e4e1ee"),o=t("white","#ffffff"),c=t("metal","#9a94b4"),l=t("belt","#463f57"),h=t("pit","#b7c4ee"),u=t("tile","#d9e0f7"),d=t("red","#0b8fc4"),f=t("lamp","#fff1d6"),m=Jt.L,{pitZ0:b,pitZ1:g,pitY:p}=Jt;n("Floor front",r,m+20,.2,22,0,-.1,b-11),n("Floor back",r,m+20,.2,12,0,-.1,g+6),n("Floor side",r,10,.2,g-b,-(m/2+5),-.1,(b+g)/2),n("Floor side",r,10,.2,g-b,m/2+5,-.1,(b+g)/2),n("Pit bottom",h,m,.2,g-b,0,p-.1,(b+g)/2),n("Pit wall",u,m,-p,.2,0,p/2,g),n("Pit wall",u,m,-p,.2,0,p/2,b);for(let x=-m/2+1.3;x<m/2;x+=1.3)n("Tile line",h,.03,-p,.02,x,p/2,g-.11);for(let x=p+.65;x<0;x+=.65)n("Tile line",h,m,.03,.02,0,x,g-.11);for(let x of[-3.2,3.6]){for(let _ of[-.22,.22])n("Ladder rail",c,.06,-p+.9,.06,x+_,p/2+.45,g-.3);for(let _=p+.35;_<.5;_+=.42)n("Ladder rung",c,.5,.05,.05,x,_,g-.3)}n("Pit wall",u,.2,-p,g-b,-m/2,p/2,(b+g)/2),n("Pit wall",u,.2,-p,g-b,m/2,p/2,(b+g)/2),n("Pit rim",o,m+.5,.12,.4,0,.06,b-.1),n("Pit rim",o,m+.5,.12,.4,0,.06,g+.1),n("Pit stripe",d,m+.5,.13,.08,0,.065,b+.06),n("Pit stripe",d,m+.5,.13,.08,0,.065,g-.06),n("Back wall",a,m+30,9,.4,0,4.5,g+4);for(let x=-4;x<=4;x++)n("Wall rib",o,.5,9,.3,x*5,4.5,g+3.75);n("Belt frame",c,m,.3,1.15,0,Jt.beltY-.2,Jt.beltZ),n("Belt top",l,m,.04,1.05,0,Jt.beltY-.03,Jt.beltZ);for(let x=-m/2+1;x<m/2;x+=2.3)n("Belt leg",c,.12,Jt.beltY-.3,.12,x,(Jt.beltY-.3)/2,Jt.beltZ-.45),n("Belt leg",c,.12,Jt.beltY-.3,.12,x,(Jt.beltY-.3)/2,Jt.beltZ+.45);for(let x=0;x<Jt.N;x++){let _=(x-(Jt.N-1)/2)*Jt.D;s("Table top",o,.46,.46,.05,_,.74,.25),s("Table stem",c,.05,.05,.72,_,.37,.25,10),s("Table foot",c,.22,.26,.04,_,.02,.25),s("Hero stool",o,.22,.22,.06,_,.46,-.5),s("Stool stem",c,.04,.04,.44,_,.22,-.5,8),n("Glove box",d,.3,.22,.26,_,.58,.62)}let v=new pt;return v.name="Camera_Cinematic",v.position.set(-9.5,4.4,-7.5),v.lookAt(0,.4,2.4),i.add(v),i.updateMatrixWorld(!0),i}async function nf(i){if(i==="factory")return ay();let e=document.querySelector("meta[name=assets][content=glb]")?await fetch(`scenes/${i}.glb`).then(r=>r.ok&&!/html/.test(r.headers.get("content-type")||"")?r.arrayBuffer():null).catch(()=>null):null;if(!e){let{glb:r}=await(await fetch(`scenes/${i}.json`)).json();e=Uint8Array.from(atob(r),a=>a.charCodeAt(0)).buffer}let n=(await new Promise((r,a)=>af.parse(e,"",r,a))).scene;n.updateMatrixWorld(!0);let s=0;return n.traverse(r=>{r.name=r.name.replace(/_/g," ").replace(/(\D)\d{3}$/,"$1").trim(),r.isMesh&&(r.geometry.userData.sk=i+":"+s++)}),n}async function hf(i){let e=$v[i],t=await nf(i),n={id:i,cfg:e,scene:new hn,t:0,n:{},fx:[],halos:[],flash:0,shake:0};n.U={haze:{value:new j(e.sky[1])},hazeR:{value:new R(1e3,2e3,0)},rim:{value:new j(e.rim)},sunV:{value:new R(...e.sun).normalize()},sunC:{value:new j(e.sunC)}},n.sky=Qv(...e.sky),n.scene.background=n.sky,["01","04","06","08","11","12"].includes(i)&&new hi().load(`skies/${i}.webp`,A=>{A.colorSpace=Ye,n.scene.background=A,n.fx.push(()=>{let y=n.cam.aspect,M=16/9,D=new Ht().setFromQuaternion(n.cam.quaternion,"YXZ");y>M?A.repeat.set(1,M/y):A.repeat.set(y/M,1),A.offset.set((1-A.repeat.x)/2+Math.sin(D.y)*.04*(1-A.repeat.x+.05),(1-A.repeat.y)/2+D.x*.05*(1-A.repeat.y+.05))})});let s;t.traverse(A=>{/^Camera.Cinematic/.test(A.name)&&(A.isCamera||!s)&&(s=A)}),n.cam=new Mt(s.isCamera?s.fov:35,1.42,.05,400),s.getWorldPosition(n.cam.position),s.getWorldQuaternion(n.cam.quaternion),n.baseFov=n.cam.fov,n.basePos=n.cam.position.clone(),n.baseQ=n.cam.quaternion.clone(),n.fwd=new R(0,0,-1).applyQuaternion(n.baseQ),n.right=new R(1,0,0).applyQuaternion(n.baseQ),n.up=new R(0,1,0).applyQuaternion(n.baseQ);let r={},a=(A,y="")=>{let M=(A.name||"m").replace(/\.\d+$/,"");if(r[y+M])return r[y+M];let D=A.color?A.color.clone():new j(1,1,1),N;if((e.glass||[]).includes(M))N=new dt({color:D.clone().lerp(new j("#ffffff"),.4),transparent:!0,opacity:.16,depthWrite:!1});else if((e.emit||[]).includes(M))N=new dt({color:D.clone().multiplyScalar(e.emitK??1.6)}),N.userData.emit=!0,N.userData.base=N.color.clone();else{let O=D.clone().multiplyScalar(e.shadeK).multiply(new j(e.tint).multiplyScalar(1.6));N=gt(D,O,n)}return N.name=M,r[y+M]=N};n.mats=r;let o=ey[i],c=[];o&&t.traverse(A=>{A!==t&&o.test(A.name)&&!c.some(y=>sf(y,A))&&c.push(A)});let l={},h={},u=ah.get(i+"|static"),d={};t.traverse(A=>{var D;if(!A.isMesh)return;let y=(A.material.name||"m").replace(/\.\d+$/,"");if((e.halos||{})[y]&&(h[y]||(h[y]=[])).push(Xe(A)),c.some(N=>sf(N,A)))return;if(u){d[y]||(d[y]=A.material);return}let M=ih(A.geometry,A.matrixWorld);(l[D=y+(_o(M)?"|flat":"")]||(l[D]={mat:A.material,geoms:[],flat:_o(M)})).geoms.push(M)});let f=rr(new j(e.line),Ft?.0019:.0015);n.hull=f,u&&u.forEach(([A,y,M])=>{l[A]={mat:d[A.split("|")[0]],g:y,flat:M}});let m=[];for(let A in l){let y=l[A].g;if(!y){if(y=Xn(l[A].geoms,!1),!y)continue;y=sh(y),m.push([A,y,l[A].flat])}let M=new Me(y,a(l[A].mat)),D=M.material.transparent;if(M.castShadow=!D&&!M.material.userData.emit,M.receiveShadow=!D,n.scene.add(M),!D&&!M.material.userData.emit&&!l[A].flat){let N=new Me(Yt(y),f);n.scene.add(N)}}!u&&i!=="factory"&&ah.set(i+"|static",m);let b=i==="factory"?new Map:ah,g=b;function p(A,y="",M=f){var Y;let D=new R,N=new We,O=new R;A.matrixWorld.decompose(D,N,O);let L,F=W=>{let B=W.material.userData.emit||W.material.transparent;W.castShadow=!B,W.receiveShadow=!0,B||W.add(new Me(Yt(W.geometry),M))};if(A.isMesh){let W=A.geometry.userData.sk||A.geometry.uuid,B=b.get(W);if(!B){let $=ih(A.geometry,new Ve);B={g:sh($),flat:_o($)},b.set(W,B)}L=new Me(B.g,a(A.material,y)),B.flat||F(L)}else{L=new vt;let W=A.matrixWorld.clone().invert(),B={},$=[];A.traverse(z=>{z.isMesh&&$.push(z.geometry.userData.sk||z.geometry.uuid,z.material.name,W.clone().multiply(z.matrixWorld).elements.map(K=>K.toFixed(3)).join(","))});let X=$.join("|"),fe=g.get(X);if(fe)fe.forEach(([z,K,ce])=>{let le=new Me(z,a(K,y));ce?le.castShadow=!1:F(le),L.add(le)});else{let z=[];A.traverse(K=>{var ce;if(K.isMesh){let le=ih(K.geometry,W.clone().multiply(K.matrixWorld)),Q=_o(le);(B[ce=(K.material.name||"m").replace(/\.\d+$/,"")+(Q?"|flat":"")]||(B[ce]={mat:K.material,geoms:[],flat:Q})).geoms.push(le)}});for(let K in B){let ce=Xn(B[K].geoms,!1);if(!ce)continue;ce=sh(ce),z.push([ce,B[K].mat,!!B[K].flat]);let le=new Me(ce,a(B[K].mat,y));B[K].flat?le.castShadow=!0:F(le),L.add(le)}g.set(X,z)}}L.name=A.name,L.position.copy(D),L.quaternion.copy(N),L.scale.copy(O),n.scene.add(L);let k=A.name.replace(/\.\d+$/,"");return((Y=n.n)[k]||(Y[k]=[])).push(L),L.userData.p0=L.position.clone(),L.userData.r0=L.rotation.clone(),L.userData.s0=L.scale.clone(),L}{let A=performance.now();for(let y of c)p(y),performance.now()-A>12&&(await new Promise(M=>setTimeout(M,0)),A=performance.now())}if(e.include){let A=e.include,y=await nf(A.id),M=t.getObjectByName(A.on),D=new Ge().setFromObject(M),N=D.getCenter(new R);y.position.set(N.x,D.max.y,N.z),y.updateMatrixWorld(!0);let O=rr(new j(e.line),Ft?.0019:.0015);n.clip=new on(new R(0,-1,0),99);let L=p(y.getObjectByName(A.node),"tw:",O);for(let F in r)F.startsWith("tw:")&&(r[F].clippingPlanes=[n.clip]);O.clippingPlanes=[n.clip],n.twin=L,n.twinBase=D.max.y,n.twinH=new Ge().setFromObject(L).getSize(new R).y}n.toonVC=Jv,n.root=t,n.scene.updateMatrixWorld(!0);for(let A in h){let[y,M]=e.halos[A];h[A].sort((D,N)=>D.distanceTo(n.cam.position)-N.distanceTo(n.cam.position)).slice(0,e.maxHalos||4).forEach(D=>n.halos.push(Object.assign(Eo(n,D,y,M),{userData:{s:y,ph:Math.random()*6}})))}n.fx.push(()=>n.halos.forEach(A=>{let y=A.getWorldPosition(new R).distanceTo(n.cam.position)/Math.max(.2,A.userData.s),M=Math.min(1,Math.max(0,(y-1.5)/4));A.visible=M>.01,A.material.opacity=Math.min(A.material.opacity,.28*M)}));let v=new Ge().setFromObject(n.scene),x=v.getCenter(new R),_=v.getSize(new R).length()*.5;n.bc=x,n.box=v,n.U.hazeR.value.set(_*.55,_*2.6,e.haze??.5),n.sun=new Di(e.sunC,1),n.sun.position.copy(x).addScaledVector(n.U.sunV.value,_*1.5),n.sun.target.position.copy(x),n.sun.castShadow=!0;let E=n.sun.shadow.camera,w=Math.min(_,e.shadowR??40);E.left=-w,E.right=w,E.top=w,E.bottom=-w,E.near=.1,E.far=_*4;{let A=window.AKAI_LITE?512:Ft?768:1536;n.sun.shadow.mapSize.set(A,A)}n.sun.shadow.bias=-4e-4,n.sun.shadow.normalBias=.03,n.scene.add(n.sun,n.sun.target),await ry(n),n.scene.add(n.cam);let T=new Me(new Bt(40,40),new dt({color:"#fff8ec",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));T.position.z=-.3,T.renderOrder=999,T.frustumCulled=!1,n.cam.add(T),n.fx.push(()=>{let A=n.flash;T.visible=A>.01,A>.9?(T.material.blending=dl,T.material.blendSrc=pl,T.material.blendDst=fl,T.material.color.set("#ffffff"),T.material.opacity=1):(T.material.blending=Mi,T.material.color.set("#fff8ec"),T.material.opacity=A*.85),n.flash=Math.max(0,A-(A>.9?.035:(n.dt||.016)*1.5))}),(uf[i]||(()=>{}))(n),(dy[i]||(()=>{}))(n);{let A=uy[n.id];if(A){let y=n.n[A[0]]?.[0],M=A[2]?n.n[A[1]]?.[1]:n.n[A[1]]?.[0];if(y&&M){let D=lh(y).lerp(lh(M),.5).add(Z(0,.25,0));fi(n,D,1.1,12,"heart"),fi(n,D,1.3,5,"knot",[1,1,1],.16)}}n.id==="04"&&(n.n["Seated copy"]||[]).filter((y,M)=>M%5===0).slice(0,6).forEach(y=>fi(n,lh(y).add(Z(0,.4,0)),.7,4,"heart")),(n.id==="09"||n.id==="03")&&fi(n,n.bc.clone().add(Z(0,.6,0)),1.6,6,"knot",[1,1,1],.16)}return n}function sf(i,e){for(let t=e;t;t=t.parent)if(t===i)return!0;return!1}function oy(i,e){i.U.sunV.value.copy(e).normalize(),i.sun.position.copy(i.bc).addScaledVector(i.U.sunV.value,i.box.getSize(new R).length()*.75)}function ch(i,e,t=160,n=1){let s=i.box,r=s.getSize(new R).multiplyScalar(.45*n),a=new Float32Array(t*3),o=[];for(let h=0;h<t;h++)o.push([Math.random(),Math.random(),Math.random(),Math.random()*6]);let c=new at;c.setAttribute("position",new it(a,3));let l=new ai(c,new Ai({color:e,map:of,size:.035,transparent:!0,opacity:.8,depthWrite:!1,blending:Dn}));i.scene.add(l),i.fx.push(h=>{for(let u=0;u<t;u++){let d=o[u];a[u*3]=i.bc.x+(d[0]-.5)*r.x*2+Math.sin(h*.3+d[3])*.2,a[u*3+1]=i.box.min.y+(d[1]+h*.02*(.5+d[2]))%1*r.y*2,a[u*3+2]=i.bc.z+(d[2]-.5)*r.z*2+Math.cos(h*.25+d[3])*.2}c.attributes.position.needsUpdate=!0})}var tn=(i,e)=>{e&&(e.traverse(t=>t.layers.enable(1)),i.pop=!0)},cy=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.translate(32,32),e.fillStyle="#fff",e.beginPath();for(let t=0;t<8;t++){let n=t%2?4:30,s=t*Math.PI/4;e.lineTo(Math.cos(s)*n,Math.sin(s)*n)}return e.fill(),new jt(i)})();function Fn(i,e,t,n=40,s=[2.2,1.9,1.4],r=.09){let a=new Float32Array(n*3),o=new Float32Array(n);for(let u=0;u<n;u++){let d=Z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(t*(.35+Math.random()*.65));a.set([e.x+d.x,e.y+d.y,e.z+d.z],u*3),o[u]=Math.random()*6.3}let c=new at;c.setAttribute("position",new it(a,3)),c.setAttribute("ph",new it(o,1));let l={t:{value:0},map:{value:cy},c:{value:new j(...s)},s:{value:r}},h=new ai(c,new mt({uniforms:l,transparent:!0,depthWrite:!1,blending:Dn,vertexShader:"attribute float ph; uniform float t, s; varying float a; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); float k = pow(max(0.0, sin(t * 2.2 + ph)), 3.0); a = k; gl_PointSize = s * 900.0 * (0.25 + k) / -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D map; uniform vec3 c; varying float a; void main(){ vec4 m = texture2D(map, gl_PointCoord); gl_FragColor = vec4(c * m.r * a, m.r * a); }"}));return h.frustumCulled=!1,i.scene.add(h),i.fx.push(u=>l.t.value=u),tn(i,h),h}var ly=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");return e.fillStyle="#fff",e.beginPath(),e.moveTo(32,56),e.bezierCurveTo(4,36,6,10,22,10),e.bezierCurveTo(29,10,32,16,32,20),e.bezierCurveTo(32,16,35,10,42,10),e.bezierCurveTo(58,10,60,36,32,56),e.fill(),new jt(i)})(),hy=new hi().load("brand/ic/knot.png?v=mno");function fi(i,e,t,n=14,s="heart",r=[2.4,.45,.5],a=.12){let o=new Float32Array(n*3),c=new Float32Array(n);for(let d=0;d<n;d++)o.set([e.x+(Math.random()-.5)*t,e.y+(Math.random()-.5)*t*.3,e.z+(Math.random()-.5)*t],d*3),c[d]=Math.random();let l=new at;l.setAttribute("position",new it(o,3)),l.setAttribute("ph",new it(c,1));let h={t:{value:0},map:{value:s==="knot"?hy:ly},c:{value:new j(...r)},s:{value:a},h:{value:t*1.6},tint:{value:s==="knot"?0:1}},u=new ai(l,new mt({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`attribute float ph; uniform float t, s, h; varying float a; varying float rot;
      void main(){ float k = fract(t * 0.09 + ph); vec3 q = position; q.y += k * h; q.x += sin(t * 1.4 + ph * 20.0) * 0.12 * h * 0.3; rot = sin(t * 2.0 + ph * 9.0) * 0.4;
        a = smoothstep(0.0, 0.15, k) * (1.0 - smoothstep(0.75, 1.0, k)); vec4 mv = modelViewMatrix * vec4(q, 1.0); gl_PointSize = s * 900.0 * (0.6 + 0.4 * sin(ph * 30.0)) / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 c; uniform float tint; varying float a; varying float rot;
      void main(){ vec2 uv = gl_PointCoord - 0.5; uv = mat2(cos(rot), -sin(rot), sin(rot), cos(rot)) * uv + 0.5; vec4 m = texture2D(map, vec2(uv.x, 1.0 - uv.y));
        float al = tint > 0.5 ? m.r : m.a; if (al * a < 0.05) discard; gl_FragColor = vec4((tint > 0.5 ? c : m.rgb * 1.4), al * a); }`}));return u.frustumCulled=!1,u.renderOrder=5,i.scene.add(u),i.fx.push(d=>h.t.value=d),tn(i,u),u}function sr(i,e,t=90,n="#ffb7c9"){let s=new js(.035,6);s.scale(1,.55,1);let r=new dt({color:new j(n),side:qt}),a=new Un(s,r,t);a.frustumCulled=!1,i.scene.add(a),tn(i,a);let o=e.getSize(Z()),c=Array.from({length:t},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6,.6+Math.random()*.8]),l=new Ve,h=new We,u=new Ht,d=Z(),f=Z(1,1,1);return i.fx.push(m=>{for(let b=0;b<t;b++){let g=c[b],p=(m*.05*g[4]+g[1])%1;d.set(e.min.x+(g[0]+m*.03*g[4])%1*o.x+Math.sin(m*1.3+g[3])*.3,e.max.y-p*o.y,e.min.z+g[2]*o.z),u.set(m*2.1*g[4]+g[3],m*1.4+g[3],m*1.7),h.setFromEuler(u),l.compose(d,h,f),a.setMatrixAt(b,l)}a.instanceMatrix.needsUpdate=!0}),a}var Z=(i=0,e=0,t=0)=>new R(i,e,t);function Gr(i,e){if(!e)return null;let t=i.rc||(i.rc=new Zs);return t.setFromCamera(new Ce(e.x,e.y),i.cam),t}function Mo(i,e,t,n=3.2,s=.2){let r=i.root.getObjectByName(e);if(!r)return;let a=new Ge().setFromObject(r),o=a.getCenter(Z()),c=a.getSize(Z()),l=[0,1,2].sort((x,_)=>c.getComponent(x)-c.getComponent(_)),h=Z(),u=Z();h.setComponent(l[1],c.getComponent(l[1])*.42),u.setComponent(l[2],c.getComponent(l[2])*.42);let d=i.bc.clone().sub(o);d.y=0,d.normalize(),d.y=-.6,d.normalize();let f=[o.clone().add(h).add(u),o.clone().sub(h).add(u),o.clone().sub(h).sub(u),o.clone().add(h).sub(u)],m=f.map(x=>x.clone().addScaledVector(d,n).lerp(o.clone().addScaledVector(d,n),-.18)),b=[],g=[];for(let x=0;x<4;x++){let _=(x+1)%4;[f[x],f[_],m[_],f[x],m[_],m[x]].forEach((E,w)=>{b.push(E.x,E.y,E.z),g.push([0,0,1,0,1,1][w])})}let p=new at;p.setAttribute("position",new Qe(b,3)),p.setAttribute("t",new Qe(g,1));let v=new Me(p,new mt({transparent:!0,depthWrite:!1,side:qt,blending:Dn,uniforms:{c:{value:new j(t)},op:{value:s}},vertexShader:"attribute float t; varying float vt; void main(){ vt = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 c; uniform float op; varying float vt; void main(){ float s = 1.0 - floor(vt * 3.0) / 3.0; gl_FragColor = vec4(c * op * s * s, 1.0); }"}));return v.renderOrder=4,i.scene.add(v),v}var uy={"05":["Date partner","Date partner",1],"06":["Partner left","Umbrella holder"],"07":["Floor seated man","Floor seated woman"],"08":["Man carrying partner","Carried woman"],10:["Older man","Older woman"],12:["Man on parapet","Woman on parapet"]};var lh=i=>{let e=new Ge().setFromObject(i?.userData?.mannequin||i);return e.getCenter(Z()).setY(e.min.y+(e.max.y-e.min.y)*.55)};var dy={"01"(i){let e=i.halos[0]?.position;e&&(Fn(i,e.clone(),2.2,60,[2.6,2.1,1.3],.14),fi(i,e.clone().add(Z(0,.5,0)),3,14,"heart"),fi(i,e.clone(),4,6,"knot",[1,1,1],.3)),sr(i,i.box.clone().expandByScalar(-1),70,"#ffd6e2")},14(i){let e=i.root.getObjectByName("Phone");if(e){let t=Xe(e);Fn(i,t.clone().add(Z(0,.15,0)),.45,40,[1.6,2.2,2.8],.045),fi(i,t.clone().add(Z(0,.1,0)),.5,8,"heart",[2.4,.45,.5],.05)}},"02"(i){let e=i.root.getObjectByName("Phone on bed");if(e){let t=Xe(e);Fn(i,t.clone().add(Z(0,.3,0)),.8,50,[1.4,2,2.8],.07),fi(i,t.clone().add(Z(0,.3,0)),.9,10,"heart",[1.6,.5,.6],.07)}},21(i){Fn(i,i.bc.clone().add(Z(0,1,0)),i.box.getSize(Z()).length()*.3,120,[1.8,2.4,2.8],.1),fi(i,i.bc.clone(),6,14,"knot",[1,1,1],.25)},"04"(i){sr(i,i.box.clone().expandByScalar(-2),120,"#ffc8d8"),Fn(i,i.bc.clone().add(Z(0,2,0)),10,90,[2.4,2,1.5],.16)},"05"(i){Fn(i,i.bc.clone().add(Z(0,.9,0)),1.2,40,[2.4,1.9,1.4],.07),sr(i,i.box.clone(),40,"#ffc3d2")},"03"(i){(i.n["Scan ring"]||[]).forEach(l=>tn(i,l));let e=(()=>{let l=new Dr(.3,.62,8,1),h=new Dr(.3,.4,8,1);l.translate(0,.31,0),h.rotateX(Math.PI),h.translate(0,-.2,0);let u=Xn([l.toNonIndexed(),h.toNonIndexed()].map(d=>(d.deleteAttribute("uv"),d.deleteAttribute("normal"),d)));return u.computeVertexNormals(),u})(),t={t:{value:0}},n=new mt({uniforms:t,toneMapped:!1,vertexShader:"varying vec3 vW, vO; void main(){ vO = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float t; varying vec3 vW, vO;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        void main(){
          vec3 n = normalize(cross(dFdx(vW), dFdy(vW))); vec3 v = normalize(cameraPosition - vW); if (dot(n, v) < 0.0) n = -n;
          float facet = h(floor(n * 6.0 + 0.5));                                   /* every facet its own shade, like a cut stone */
          float lit = clamp(dot(n, normalize(vec3(.4, .9, .5))), 0.0, 1.0);
          vec3 deep = vec3(.32, .01, .03), red = vec3(1.0, .07, .05), hot = vec3(1.0, .55, .45);
          vec3 c = mix(deep, red, .35 + .65 * lit) * (.75 + .5 * facet);
          vec3 q = vO * 9.0;                                                        /* light caught inside: slow, folding caustic veins */
          float vein = abs(sin(q.x * 1.3 + sin(q.y * 1.7 + t * 1.1) * 1.6 + t * .7) + sin(q.z * 1.1 - q.y * .9 - t * .9));
          c += hot * smoothstep(.22, .0, vein) * .9;
          float spark = step(.985, h(floor(vO * 40.0) + floor(t * 3.0)));          /* glints that come and go */
          c += vec3(1.0, .85, .8) * spark * 1.5;
          float fr = pow(1.0 - abs(dot(n, v)), 2.5); c = mix(c, vec3(1.0, .72, .7), fr * .75);
          c += red * (.35 + .15 * sin(t * 2.0));                                    /* it glows (HDR: the bloom picks it up) */
          gl_FragColor = vec4(c * 1.35, 1.0);
        }`});n.extensions={derivatives:!0};let s=new Me(e,n);s.add(new Me(Yt(e),i.hull));let r=new Tn("#1aa3d9",3.5,3.2,2);s.add(r);let a=i.views?.twin?.target||i.bc;s.position.copy(a).add(Z(0,.95,0)),i.scene.add(s),tn(i,s),i.core=s;let o=Eo(i,s.position.clone(),1.6,"#ff4a3a");i.popM=.55,i.popAlways=!0,Fn(i,s.position.clone(),.9,40,[2.6,.6,.5],.05);let c=i.update;i.update=(l,h,u,d)=>{c?.(l,h,u,d),t.t.value=l;let f=i.reveal??0,m=Math.min(1,i.coreGrow??.4);s.rotation.y=l*.5,s.rotation.z=Math.sin(l*.6)*.12;let b=Math.min(1,f*3);s.position.y=a.y+.95-b*.85+Math.sin(l*1.4)*.05*(1-b),o.position.copy(s.position),s.scale.setScalar((.85+m*.45)*(1-Math.pow(b,2)*.9)),s.visible=o.visible=f<.4,r.intensity=3.5*(1-b)}},"06"(i){let e=i.n["Red umbrella"]?.[0],t=i.n["Umbrella holder"]?.[0]?.userData.mannequin;if(e&&t?.userData.hands?.R){i.scene.updateMatrixWorld(!0);{let d=i.n["Partner left"]?.[0]?.userData.mannequin,f=t.getWorldPosition(Z()),m=d?d.getWorldPosition(Z()):f.clone().add(Z(1,0,0)),b=m.sub(f).setY(0).normalize(),g=new We().setFromAxisAngle(Z(b.z,0,-b.x),.1),p=new We().setFromEuler(new Ht(0,new Ht().setFromQuaternion(e.getWorldQuaternion(new We),"YXZ").y,0));e.quaternion.copy(e.parent.getWorldQuaternion(new We).invert().multiply(g.multiply(p))),i.scene.updateMatrixWorld(!0)}let n=t.localToWorld(t.userData.hands.R.clone()),s=new Ge().setFromObject(e),r=s.getCenter(Z()),a=Z(r.x,s.min.y+(s.max.y-s.min.y)*.14,r.z),o=e.getWorldPosition(Z()).add(n.sub(a));e.position.copy(e.parent.worldToLocal(o)),i.scene.updateMatrixWorld(!0);let c=Math.max(...["Umbrella holder","Partner left"].map(d=>i.n[d]?.[0]?.userData.mannequin).filter(Boolean).map(d=>new Ge().setFromObject(d).max.y)),l=new Ge().setFromObject(e),h=l.min.y+(l.max.y-l.min.y)*.72,u=Math.max(0,c+.06-h);u>0&&e.position.copy(e.parent.worldToLocal(e.getWorldPosition(Z()).add(Z(0,Math.min(u,.35),0)))),e.userData.p0=e.position.clone()}e&&(tn(i,e),Fn(i,Xe(e).add(Z(0,-.5,0)),1.1,36,[1.4,1.9,2.4],.07))},"07"(i){i.scene.children.filter(e=>e.isMesh&&e.geometry?.type==="BoxGeometry").forEach(e=>tn(i,e))},"08"(i){i.popM=.5,["Faceted meteor","Chunky meteor smoke","Floating debris"].forEach(e=>(i.n[e]||[]).forEach(t=>tn(i,t))),i.scene.children.filter(e=>e.isPoints).forEach(e=>tn(i,e))},10(i){let e=i.n["Older man"]?.[0];e&&Fn(i,Xe(e.parent||e).add(Z(0,.4,0)),1.2,44),i.scene.children.filter(t=>t.isMesh&&t.geometry?.type==="IcosahedronGeometry").forEach(t=>tn(i,t))},11(i){let e=i.n["Alone on left half"]?.[0],t=e?.userData.mannequin,n=[];if(i.root.traverse(s=>{/^Seat plank/.test(s.name)&&n.push(s)}),t&&n.length){let s=new Ge;n.forEach(d=>s.expandByObject(d)),i.scene.updateMatrixWorld(!0);let r=s.getSize(Z()),a=s.getCenter(Z());r.x>=r.z?a.x=s.min.x+r.x*.3:a.z=s.min.z+r.z*.3;let o=t.userData.G,c=o?.anchors?.hips,l=0;if(c){let d=o.surface.attributes.position,f=1/0;for(let m=0;m<d.count;m++){let b=d.getX(m)-c.x,g=d.getZ(m)-c.z;b*b+g*g<.012&&(f=Math.min(f,d.getY(m)))}isFinite(f)&&(l=s.max.y+.01-t.localToWorld(Z(c.x,f,c.z)).y)}let h=c?t.localToWorld(c.clone()):new Ge().setFromObject(t).getCenter(Z()),u=t.getWorldPosition(Z()).add(Z(a.x-h.x,l,a.z-h.z));t.position.copy(t.parent.worldToLocal(u))}i.scene.children.filter(s=>s.isInstancedMesh).forEach(s=>tn(i,s)),(i.n["Airborne leaf"]||[]).forEach(s=>tn(i,s)),sr(i,i.box.clone().expandByScalar(-.2),60)},12(i){sr(i,i.box.clone().expandByScalar(-.5),110);let e=[...i.n["Man on parapet"]||[],...i.n["Woman on parapet"]||[]];e[0]&&Fn(i,Xe(e[0]).add(Z(.4,.6,0)),1.4,40,[2.4,1.7,1.2])},13(i){let e=i.root.getObjectByName("Woman at table");e&&Fn(i,Xe(e).add(Z(0,.5,0)),.9,34,[2.4,1.8,1.3],.06),sr(i,i.box.clone().expandByScalar(-.4),40,"#ffc3d2")}},uf={"01"(i){i.update=(e,t)=>{i.camPush=Math.max(0,t-.3)*2.5,i.halos.forEach(n=>{n.material.opacity=.75+.25*Math.sin(e*2+n.userData.ph)})}},"02"(i){ch(i,i.cfg.dust,140,.6),Mo(i,"Window","#7f9cff",3.4,.16);let e=i.root.getObjectByName("Phone on bed"),t=new Tn("#5ee6ff",0,2.2,2);t.position.copy(Xe(e)).add(new R(0,.25,0)),i.scene.add(t),i.views={phone:{target:Xe(e),dist:.85,fov:30},clock:{target:Xe(i.root.getObjectByName("Wall clock")),dist:1,fov:26}};let n=null,s=i.root.getObjectByName("Apartment door");s&&di("umbrella",1.74).then(r=>{let a=i.cfg,o=m=>m.clone().multiplyScalar(a.shadeK).multiply(new j(a.tint).multiplyScalar(1.6)),c=new j("#ecebf2"),l=new j("#2b3a7a");n=new vt,[["surface",gt(c,o(c),i)],["joints",gt(l,o(l),i)]].forEach(([m,b])=>{if(!r[m])return;let g=new Me(r[m],b);g.castShadow=!0,g.add(new Me(Yt(r[m]),i.hull)),n.add(g)});let h=new Ge().setFromObject(s),u=h.getCenter(Z()),d=i.basePos.clone().sub(u).setY(0).normalize(),f=Z(-d.z,0,d.x);n.position.copy(u).addScaledVector(d,1.25).addScaledVector(f,.55),n.position.y=h.min.y,n.rotation.y=Math.atan2(d.x,d.z)-.5,n.visible=!1,i.scene.add(n)}),i.update=r=>{n&&(n.visible=!!i.panel?.closest(".finale"),n.rotation.z=Math.sin(r*3.1)*.025);let a=Math.pow(Math.max(0,Math.sin(r*1.7)),8);t.intensity=.8+a*3,i.halos.forEach(o=>{o.scale.setScalar(o.userData.s*(.8+a*.6)),o.material.opacity=.6+a*.4})}},"03"(i){let e=i.n["Scan ring"]||[],t=(i.n["Status light"]||[])[0],n=new Me(new Ir(.42,.012,6,64),new dt({color:"#1aa3d9"}));n.rotation.x=Math.PI/2,i.scene.add(n);let s=Eo(i,Z(),.9,"#ff5a4a"),r=i.twin?Xe(i.twin):i.bc;i.views={twin:{target:r}},i.update=(a,o,c,l)=>{let h=i.reveal??1,u=i.twinBase+h*(i.twinH+.06);i.clip&&(i.clip.constant=u);let d=h>.001&&h<.999;if(n.visible=s.visible=d,n.position.set(r.x,u,r.z),s.position.copy(n.position),e.forEach(f=>f.visible=(i.face||0)<.3),i.twin?.userData.alts){let f=i.twin.userData.mannequin,m=i.twin.userData.alts,b=(i.face||0)>.5?i.monoPose??-1:-1;b!==i.poseI&&(i.poseI=b,i.poseT=a);let g=1+Math.sin(Math.min(1,(a-(i.poseT||0))*5)*Math.PI)*.06;f.visible=b<0,m.forEach((p,v)=>{p.visible=v===b,v===b&&p.scale.setScalar(g)})}if(e.forEach((f,m)=>{let b=d?u-i.twinBase-.15+m*.12+(f.userData.p0.y-f.userData.p0.y):Math.sin(a*.9+m*2.1)*.55-.2;f.position.y+=(f.userData.p0.y+b-f.position.y)*.12,f.rotation.y=a*(m%2?.4:-.3)*(d?3:1)}),i.twin){i.drag=(i.drag||0)+((l?l.x*1.2:0)-(i.drag||0))*.06;let f=i.face||0;i.twin.rotation.y=i.twin.userData.r0.y+((h>=1?a*.35:0)+i.drag)*(1-f)+(f?Math.sin(a*.8)*.06:0)}t&&(t.visible=Math.sin(a*(d?18:6))>-.2)}},"04"(i){let e=i.n["Cloud lobe"]||[],t=i.n["Seated copy"]||[],n=t.map(Q=>({c:Q,d:Q.userData.p0.distanceTo(i.bc.clone().setY(Q.userData.p0.y))})).sort((Q,ge)=>Q.d-ge.d);n.forEach((Q,ge)=>Q.thr=ge/n.length*.85);let s=Q=>Q<=0?0:Q>=1?1:1+Math.pow(2,-10*Q)*Math.sin((Q*10-.75)*2.094)*-1+0;i.update=(Q,ge,ve,Ee)=>{e.forEach((U,Te)=>{U.position.x=U.userData.p0.x+(Q*.25+Te*.3)%8-4});let J=i.gen??1;n.forEach(U=>{let Te=U.c.userData.mannequin;if(!Te)return;let he=Math.min(1,Math.max(0,(J-U.thr)*7));Te.scale.setScalar(Math.max(.001,1-Math.pow(1-he,3)+Math.sin(he*Math.PI)*.18)),Te.visible=he>0}),le(Q,Ee)},i.scene.updateMatrixWorld(!0);let r=i.box.min.y+.02,a=i.basePos,o=[...t].sort((Q,ge)=>Xe(Q).distanceTo(a)-Xe(ge).distanceTo(a)),c=o[0],l=Xe(c),h=c,u=o.slice(1).sort((Q,ge)=>Xe(Q).distanceTo(l)-Xe(ge).distanceTo(l))[0],d=u?u.userData.mannequin.getWorldPosition(Z()):l.clone().add(Z(1.2,0,0));u&&u.traverse(Q=>{Q.isMesh&&(Q.visible=!1)});let f=u?.userData.mannequin?u.userData.mannequin.getWorldQuaternion(new We):new We;u&&(u.userData.mannequin.visible=!1);{let Q=n.findIndex(ge=>ge.c===u);Q>=0&&n.splice(Q,1)}let m=Z().subVectors(d,l).setY(0).normalize(),b=Z().subVectors(a,l).setY(0).normalize(),g=d.clone().addScaledVector(b,1.5).addScaledVector(m,1.1).setY(r),p=1;{let Q=new Zs(g.clone().setY(i.box.max.y+1),Z(0,-1,0)),ge=[];i.root.traverse(Ee=>{Ee.isMesh&&/ground|floor/i.test((Ee.parent?.name||"")+Ee.name)&&ge.push(Ee)});let ve=Q.intersectObjects(ge,!1)[0];ve&&(g.y=ve.point.y)}i.root.traverse(Q=>{Q.isMesh&&Q.parent&&/Simulation (table|chair)|Seated copy/.test(Q.parent.name||Q.name)&&Xe(Q).clone().setY(0).distanceTo(g.clone().setY(0))<p+.5&&(Q.visible=!1)}),t.forEach(Q=>{if(Q.userData.mannequin&&Xe(Q).setY(0).distanceTo(g.clone().setY(0))<p+.6){Q.userData.mannequin.visible=!1;let ge=n.findIndex(ve=>ve.c===Q);ge>=0&&n.splice(ge,1)}}),r=g.y;let v=new vt;v.position.copy(g),i.scene.add(v),i._pit=g.clone(),i._hero=l.clone(),i._seat=d.clone();let x=new Me(new js(p,48),new dt({color:"#1a1420"}));x.rotation.x=-Math.PI/2,x.position.y=.015,x.renderOrder=1,x.material.polygonOffset=!0,x.material.polygonOffsetFactor=-4,v.add(x);let _=new Me(new Ir(p,.07,10,64),gt(new j("#0b8fc4"),new j("#8a1712"),i));_.rotation.x=Math.PI/2,_.position.y=.05,_.add(new Me(Yt(_.geometry),i.hull)),v.add(_);let E=(Q,ge,ve,Ee=512)=>{let J=document.createElement("canvas");J.width=Ee,J.height=128;let U=J.getContext("2d"),Te=new jt(J);Te.colorSpace=Ye;let he=new ns(new Ti({map:Te,transparent:!0,depthTest:!1,toneMapped:!1}));return he.renderOrder=20,he.draw=(Pe,ne=ge,De=ve)=>{U.clearRect(0,0,Ee,128),U.fillStyle=ne,U.beginPath(),U.roundRect(8,14,Ee-16,100,50),U.fill(),U.lineWidth=6,U.strokeStyle="#111113",U.stroke(),U.fillStyle=De;let we=54;do U.font=`600 ${we}px Geist, Arial, sans-serif`,we-=2;while(U.measureText(Pe).width>Ee-70&&we>24);U.textAlign="center",U.textBaseline="middle",U.fillText(Pe,Ee/2,66),Te.needsUpdate=!0},he.draw(Q),he.scale.set(Ee/512*1.05,.26,1),i.scene.add(he),tn(i,he),he};E("you","#111113","#fbfaf7",300,1.5).position.copy(l).add(Z(0,1.25,0));let T=E("no match \xB7 0","#fbfaf7","#111113");T.position.copy(g).add(Z(0,1.1,0));let A=E("date #1","#111113","#fbfaf7"),y=["#f2e6ea","#f3ecdc","#e3f0e8","#efe2f2","#f6e1dc","#e6e8f3","#f1e9d6"],M=[],D=Q=>Q.clone().multiplyScalar(i.cfg.shadeK).multiply(new j(i.cfg.tint).multiplyScalar(1.6)),N=null,O=null;Promise.all([di("sitTalk",1.74),di("carried",1.74)]).then(([Q,ge])=>{N=Q,O=ge});let L=Q=>{let ge=new j(y[Q%y.length]),ve=gt(ge,D(ge),i);ve.map=rs(N.map);let Ee=new vt,J=new Me(N.surface,ve);J.add(new Me(Yt(N.surface),i.hull)),J.castShadow=!0,Ee.add(J);let U=new Me(O.surface,ve);U.add(new Me(Yt(O.surface),i.hull)),U.castShadow=!0,U.visible=!1,Ee.add(U);let Te=cf(.085),he=new Me(Te,gt(new j("#0b8fc4"),new j("#8a1712"),i));return N.anchors?.head&&(he.position.copy(N.anchors.head).add(Z(.12,-.02,0)),he.rotation.z=-.4),he.add(new Me(Yt(Te),i.hull)),J.add(he),Ee.userData={sit:J,limp:U,v:Z(),w:Z(),state:"in"},i.scene.add(Ee),Ee},F=[],k=null,Y=-1,W=48201337,B=0,$=null,X=!1,fe=3.2,z=.38,K=new on(Z(0,1,0),-(r+.8)),ce=Z();function le(Q,ge){if(!N||!O)return;let ve=Math.floor(Q/fe),Ee=Q/fe%1;if(ve!==Y){Y=ve,W+=1+ve*7919%13;let ne=ve%11===10,De=ne?91+ve%8:2+ve*37%74,we=M.find(C=>C.userData.state==="free");we||(we=L(M.length),M.push(we)),k=we,we.visible=!0,we.userData.state="in",we.userData.good=ne,we.userData.pct=De,we.userData.sit.visible=!0,we.userData.limp.visible=!1,we.quaternion.copy(f),we.scale.setScalar(.92+ve*13%7*.025),A.draw("date #"+W.toLocaleString("en-US")),A.userData.v=-1}let J=k;if(J){let ne=d.clone();if(Ee<.18){let De=Ee/.18;ne.y+=(1-De)*(1-De)*3}else Ee<.24&&(ne.y+=Math.sin((Ee-.18)/.06*Math.PI)*.06);if(Ee>.52&&A.userData.v!==Y&&(A.userData.v=Y,A.draw(J.userData.good?J.userData.pct+"% \xB7 match":J.userData.pct+"% \xB7 no match",J.userData.good?"#0b8fc4":"#111113"),J.userData.good&&(i.flash=.3)),Ee>.7&&J.userData.state==="in")if(J.userData.good)J.userData.state="up";else{J.userData.state="fly",J.userData.sit.visible=!1,J.userData.limp.visible=!0;let De=g.clone().add(Z((Math.random()-.5)*p,0,(Math.random()-.5)*p)),we=4.4,C=d.y-r,S=(we+Math.sqrt(we*we+2*9.8*Math.max(0,C)))/9.8;J.userData.v.set((De.x-d.x)/S,we,(De.z-d.z)/S),J.userData.w.set(Math.random()*6-3,Math.random()*4,Math.random()*6-3),J.position.copy(d),F.push(J),B++,T.draw("no match \xB7 "+B.toLocaleString("en-US")),k=null}if(J===k){if(J.userData.state==="up"){let De=(Ee-.7)/.3;ne.y+=De*De*4}J.position.copy(ne)}A.position.copy(d).add(Z(0,1.45,0)),A.visible=Ee>.2&&Ee<.95}let U=Math.min(.033,i.dt||.016),Te=ge?Gr(i,ge):null,he=!!ge?.down;if(he&&!X&&Te){let ne=null,De=.6;F.forEach(we=>{let C=Te.ray.distanceToPoint(we.position.clone().add(Z(0,.3,0)));C<De&&(De=C,ne=we)}),$=ne,$&&(K.constant=-($.position.y+.4))}he||($=null),X=he;let Pe=ge?Math.hypot(ge.vx,ge.vy):0;if(Te&&Pe>.004&&!$){let ne=Z(1,0,0).applyQuaternion(i.cam.quaternion),De=Z(0,1,0).applyQuaternion(i.cam.quaternion),we=ne.multiplyScalar(ge.vx*260).add(De.multiplyScalar(Math.abs(ge.vy)*160+3.5));flyers.forEach(C=>{Te.ray.distanceToPoint(C.position)<.55&&(C.userData.kick||0)<i.t-.25&&(C.userData.kick=i.t,C.userData.v.add(we),C.userData.v.y=Math.max(C.userData.v.y,3.5),C.userData.w.set(Math.random()*10-5,Math.random()*10-5,Math.random()*10-5),C.userData.rest=0)});for(let C=0;C<heap.count;C++){let S=heapP[C];if(!S||Te.ray.distanceToPoint(S)>.5)continue;heap.setMatrixAt(C,zero),heapH.setMatrixAt(C,zero),heap.instanceMatrix.needsUpdate=heapH.instanceMatrix.needsUpdate=!0,heapP[C]=null;let I=mats[Math.floor(Math.random()*mats.length)],V=getLimp(I);V.position.copy(S),V.quaternion.random(),V.userData.v.copy(we),V.userData.vp.copy(we),V.userData.v.y=Math.max(V.userData.v.y,4),V.userData.w.set(Math.random()*10-5,Math.random()*10-5,Math.random()*10-5),V.userData.kick=i.t,flyers.push(V);break}}F.forEach(ne=>{let De=ne.userData;if(ne===$&&Te&&Te.ray.intersectPlane(K,ce)){let V=ce.clone();De.v.copy(V).sub(ne.position).multiplyScalar(12),ne.position.lerp(V,.35),De.w.multiplyScalar(.9)}else De.v.y-=9.8*U,ne.position.addScaledVector(De.v,U);let we=new We().setFromEuler(new Ht(De.w.x*U,De.w.y*U,De.w.z*U));ne.quaternion.premultiply(we);let C=ne.position.clone().sub(g).setY(0),S=C.length()<p+.2,I=S?r-.05:r;if(ne.position.y<I&&(ne.position.y=I,De.v.y=Math.abs(De.v.y)>1.5?-De.v.y*.3:0,De.v.x*=.7,De.v.z*=.7,De.w.multiplyScalar(.6)),S&&C.length()>p-z*.6&&ne!==$&&ne.position.y<r+.6){let V=C.normalize().multiplyScalar(p-z*.6);ne.position.x=g.x+V.x,ne.position.z=g.z+V.z,De.v.x*=-.3,De.v.z*=-.3}});for(let ne=0;ne<F.length;ne++)for(let De=ne+1;De<F.length;De++){let we=F[ne],C=F[De],S=we.position.clone().sub(C.position),I=S.length();if(I<z*2&&I>1e-4){let V=S.multiplyScalar((z*2-I)/I*.5);we!==$&&we.position.add(V),C!==$&&C.position.sub(V),V.y<0&&we.userData.v.y<0&&(we.userData.v.y*=.5),V.y>0&&C.userData.v.y<0&&(C.userData.v.y*=.5)}}for(;F.length>26;){let ne=F.shift();ne.visible=!1,ne.userData.state="free",ne.userData.v.set(0,0,0)}M.forEach(ne=>{ne.userData.state==="up"&&ne!==k&&(ne.visible=!1,ne.userData.state="free")})}},"05"(i){let e=i.n["Date partner"]||[];if(e.length<2)return;i.scene.updateMatrixWorld(!0);let t=i.cam.position,n=[...e].sort((y,M)=>Xe(M).distanceTo(t)-Xe(y).distanceTo(t)),s=n[0],r=n[1],a=r.userData.mannequin,o=r.position.clone(),c=i.box.min.y+.01,l=new Me(new js(.42,40),new dt({color:"#17121d"}));l.rotation.x=-Math.PI/2;let h=Xe(r).setY(c+.006);l.position.copy(h),l.scale.setScalar(.001),i.scene.add(l);let u=document.createElement("canvas");u.width=512,u.height=128;let d=u.getContext("2d"),f=new jt(u);f.colorSpace=Ye;let m=new ns(new Ti({map:f,transparent:!0,depthTest:!1,toneMapped:!1}));m.renderOrder=20,m.scale.set(.9,.225,1),i.scene.add(m),tn(i,m);let b=(y,M)=>{d.clearRect(0,0,512,128),d.fillStyle=M?"#0b8fc4":"#111113",d.beginPath(),d.roundRect(8,14,496,100,50),d.fill(),d.fillStyle="#fbfaf7";let D=52;do d.font=`600 ${D}px Geist, Arial, sans-serif`,D-=2;while(d.measureText(y).width>440&&D>24);d.textAlign="center",d.textBaseline="middle",d.fillText(y,256,66),f.needsUpdate=!0},g=["#f2e6ea","#e6e8f3","#f3ecdc","#e3f0e8","#efe2f2","#f6e1dc"],p=a?.children[0]?.material,v=()=>i.panel?.querySelector(".chip.tl"),x=()=>i.panel?.querySelector(".chip.br"),_=48201337,E=-1,w=0,T=!1,A=2.6;i.update=y=>{s.position.y=s.userData.p0.y+Math.sin(y*2.2)*.006,s.rotation.x=s.userData.r0.x+Math.sin(y*1.1)*.03;let M=Math.floor(y/A),D=y/A%1;if(M!==E){E=M,_+=1+M*7919%13,T=M%9===8,w=T?90+M%9:3+M*37%71,p&&p.color.set(g[M%g.length]),a&&a.scale.setScalar(.9+M*13%7*.03),b("Date #"+_.toLocaleString("en-US"),!1);let F=v();F&&(F.lastChild.textContent="First date #"+_.toLocaleString("en-US"))}if(D>.5&&m.userData.v!==M){m.userData.v=M,b(T?w+"% \xB7 match":w+"% \xB7 no match",T);let F=x();F&&(F.lastChild.textContent=w+"% compatible"),T&&(i.flash=.25)}let N=0,O=0;if(D<.22){let F=D/.22;N=(1-F)*(1-F)*2.2-Math.sin(F*Math.PI)*0}else D<.3&&(N=Math.sin((D-.22)/.08*Math.PI)*.07);let L=D<.66?0:D<.74?(D-.66)/.08:D<.94?1:1-(D-.94)/.06;if(l.scale.setScalar(T?.001:Math.max(.001,L)),D>.72){let F=(D-.72)/.28;T?(N=F*F*3,O=0):(N=-F*F*4.5,O=F*5)}r.position.set(o.x,o.y+N,o.z),r.rotation.set(r.userData.r0.x,r.userData.r0.y,r.userData.r0.z+O),m.position.copy(Xe(r)).add(Z(0,.95,0)),m.material.opacity=D<.3?Math.min(1,(D-.2)/.1):D>.8?Math.max(0,1-(D-.8)/.1):1,m.visible=D>.2&&D<.9}},"06"(i){let e=Ft?600:1400,t=new Float32Array(e*6),n=[],s=i.box,r=s.getSize(new R);for(let m=0;m<e;m++)n.push([Math.random(),Math.random(),Math.random(),.6+Math.random()*.6]);let a=new at;a.setAttribute("position",new it(t,3)),i.scene.add(new qs(a,new is({color:"#cfe0ff",transparent:!0,opacity:.55,depthWrite:!1})));let o=[],c=new Ja(.08,.1,24);c.rotateX(-Math.PI/2);for(let m=0;m<26;m++){let b=new Me(c,new dt({color:"#d7e6ff",transparent:!0,depthWrite:!1}));b.userData.t0=Math.random(),i.scene.add(b),o.push(b)}let l=s.min.y+.02,h=m=>m.position.set(s.min.x+Math.random()*r.x,l+.21,-1+Math.random()*3.2);o.forEach(h);let u=i.n["Vending machine"][0],d=new Tn("#7fe6ff",4,3.5,2);d.position.copy(Xe(u)).add(new R(0,0,.8)),i.scene.add(d);let f=[i.n["Red umbrella"][0],i.n["Umbrella holder"][0],i.n["Partner left"][0]];i.update=(m,b,g,p)=>{let v=p?p.x*.25:.08;for(let x=0;x<e;x++){let _=n[x],E=s.max.y+1-(_[1]+m*1.3*_[3])%1*(r.y+1.5),w=s.min.x+_[0]*r.x-(s.max.y-E)*v,T=s.min.z+_[2]*(r.z+3);t.set([w,E,T,w+v*.35,E-.35*_[3],T],x*6)}a.attributes.position.needsUpdate=!0,o.forEach(x=>{let _=(m*1.4+x.userData.t0)%1;_<.03&&h(x),x.scale.setScalar(.4+_*2.6),x.material.opacity=(1-_)*.7}),d.intensity=Math.random()>.985?.5:4,i.halos.forEach(x=>x.material.opacity=d.intensity>1?.9:.3),f.forEach((x,_)=>{x&&(x.rotation.z=x.userData.r0.z+Math.sin(m*1.3+_*.4)*.02)})}},"07"(i){ch(i,i.cfg.dust,120,.7),Mo(i,"Large sliding window","#ffe2a8",4,.14);let e=["Bare bulb","Bare bulb cable","Bulb socket"].flatMap(E=>i.n[E]||[]),t=(i.n["Bare bulb"]||[])[0],n=new pt;n.position.set(t.position.x,i.box.max.y-.05,t.position.z),i.scene.add(n),e.forEach(E=>n.attach(E)),i.halos.forEach(E=>n.attach(E));let s=new Tn("#ffd27a",2.5,4,2);t.add(s);let r=[...i.n["Floor seated man"]||[],...i.n["Floor seated woman"]||[]],a=i.root.getObjectByName("Floor"),o=a?new Ge().setFromObject(a):i.box,c=o.max.y,l=gt(new j("#d9a066"),new j("#9b5f4c"),i),h=gt(new j("#efe0c2"),new j("#b9a088"),i),u=Ft?14:26,d=[],f=new We,m=new Ht,b=new Ve;for(let E=0;E<u;E++){let w=.26+Math.random()*.3,T=w*(1+Math.random()*.5),A=w*(.6+Math.random()*.5),y=w*(.8+Math.random()*.4),M=new ln(T,A,y),D=new Me(M,l);D.castShadow=D.receiveShadow=!0,D.add(new Me(M,i.hull));let N=new Me(new ln(T*1.004,A*1.004,y*.16),h);D.add(N),D.visible=!1,i.scene.add(D),d.push({m:D,v:Z(),w:Z(),hy:A/2,he:Z(T/2,A/2,y/2),r:Math.max(T,y)*.55,live:!1})}let g=()=>d.forEach((E,w)=>{let T,A,y=0;do T=o.min.x+.4+Math.random()*(o.max.x-o.min.x-.8),A=o.min.z+.4+Math.random()*(o.max.z-o.min.z-.8);while(y++<20&&p.some(M=>Math.hypot(T-M.x,A-M.z)<M.r+E.r));E.m.position.set(T,c+3.5+w*.28,A),E.v.set(0,-2,0),E.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(5),E.m.quaternion.random(),E.m.visible=E.live=!0}),p=r.map(E=>{let w=new Ge().setFromObject(E),T=w.getCenter(Z());return{x:T.x,z:T.z,r:Math.max(w.max.x-w.min.x,w.max.z-w.min.z)*.5+.05,top:w.max.y}});i.onClick=g;let v=!1,x=new on(Z(0,1,0),-(c+.25)),_=Z();i.update=(E,w,T,A)=>{n.rotation.z=Math.sin(E*1.6)*.22,n.rotation.x=Math.sin(E*1.1)*.08,r.forEach((O,L)=>{O.position.y=O.userData.p0.y+Math.abs(Math.sin(E*7+L*1.3))*.025*(Math.sin(E*.7+L)>0?1:.2)}),!v&&w>.05&&(v=!0,g());let y=Math.min(.033,i.dt||.016),M=Gr(i,A),D=A?Math.hypot(A.vx,A.vy):0,N=M&&M.ray.intersectPlane(x,_)?_:null;for(let O of d){if(!O.live)continue;let L=O.m.position;if(N&&D>.002){let k=L.x-N.x,Y=L.z-N.z,W=Math.hypot(k,Y);if(W<.9){let B=(1-W/.9)*(2+D*220);O.v.x+=k/(W+.01)*B*y*8,O.v.z+=Y/(W+.01)*B*y*8,O.v.y+=B*y*6,O.w.addScalar((Math.random()-.5)*B*.4)}}Math.abs(T)>2.5&&L.y-O.hy<c+.05&&(O.v.y+=Math.min(4.5,Math.abs(T)*.09)*(.5+Math.random()*.7),O.v.x+=(Math.random()-.5)*.8,O.v.z+=(Math.random()-.5)*.8,O.w.addScalar((Math.random()-.5)*4)),O.v.y-=9.8*y,L.addScaledVector(O.v,y),f.setFromEuler(m.set(O.w.x*y,O.w.y*y,O.w.z*y)),O.m.quaternion.premultiply(f);let F=b.makeRotationFromQuaternion(O.m.quaternion).elements;if(O.hy=Math.abs(F[1])*O.he.x+Math.abs(F[5])*O.he.y+Math.abs(F[9])*O.he.z,L.y-O.hy<c+.002){L.y=c+O.hy,O.v.y=Math.abs(O.v.y)>1?-O.v.y*.28:0,O.v.x*=.82,O.v.z*=.82,O.w.multiplyScalar(.7),m.setFromQuaternion(O.m.quaternion,"YXZ");let k=Y=>Math.round(Y/(Math.PI/2))*(Math.PI/2);m.x+=(k(m.x)-m.x)*.25,m.z+=(k(m.z)-m.z)*.25,O.m.quaternion.setFromEuler(m)}(L.x<o.min.x+O.r||L.x>o.max.x-O.r)&&(L.x=yt.clamp(L.x,o.min.x+O.r,o.max.x-O.r),O.v.x*=-.4),(L.z<o.min.z+O.r||L.z>o.max.z-O.r)&&(L.z=yt.clamp(L.z,o.min.z+O.r,o.max.z-O.r),O.v.z*=-.4)}for(let O=0;O<3;O++)for(let L=0;L<u;L++)for(let F=L+1;F<u;F++){let k=d[L],Y=d[F];if(!k.live||!Y.live)continue;let W=k.m.position,B=Y.m.position,$=W.x-B.x,X=W.z-B.z,fe=Math.hypot($,X),z=(k.r+Y.r)*.82,K=W.y-B.y,ce=k.hy+Y.hy;if(!(fe>=z||Math.abs(K)>=ce))if(Math.abs(K)>ce*.55){let le=K>0?k:Y,Q=K>0?Y:k;le.m.position.y=Q.m.position.y+ce,le.v.y<0&&(le.v.y=0),le.v.x*=.9,le.v.z*=.9}else{let le=(z-fe)/Math.max(fe,.001)*.5;W.x+=$*le,W.z+=X*le,B.x-=$*le,B.z-=X*le}}for(let O of d)if(O.live)for(let L of p){let F=O.m.position.x-L.x,k=O.m.position.z-L.z,Y=Math.hypot(F,k),W=L.r+O.r*.7;if(Y<W&&O.m.position.y-O.hy<L.top){let B=(W-Y)/Math.max(Y,.001);O.m.position.x+=F*B,O.m.position.z+=k*B,O.v.x+=F*B*4,O.v.z+=k*B*4}}}},"08"(i){let e=i.n["Faceted meteor"][0],t=i.n["Chunky meteor smoke"]||[],n=i.n["Floating debris"]||[];{let J=i.n["Man carrying partner"]?.[0],U=i.n["Carried woman"]?.[0],Te=J?.userData.mannequin,he=U?.userData.mannequin;if(Te&&he){i.scene.updateMatrixWorld(!0);let Pe=Te.getWorldQuaternion(new We),ne=new Ht().setFromQuaternion(Pe,"YXZ").y,De=Z(Math.sin(ne),0,Math.cos(ne)),we=Te.userData.hands,C=we?.R&&we?.L?Te.localToWorld(we.R.clone().lerp(we.L,.5)):Te.getWorldPosition(Z()).add(Z(0,1,0)).addScaledVector(De,.35),S=new Ge().setFromObject(he),I=S.getCenter(Z()),V=he.getWorldPosition(Z()).sub(I);he.rotation.set(0,0,0),he.updateMatrixWorld(!0);let q=new We().setFromEuler(new Ht(0,ne+Math.PI/2,0)),re=U.getWorldQuaternion(new We).invert();he.quaternion.copy(re.multiply(q)),he.updateMatrixWorld(!0);let be=new Ge().setFromObject(he),ie=be.getCenter(Z()),Se=C.clone().addScaledVector(De,.06).add(Z(0,(be.max.y-be.min.y)*.18,0));he.position.add(U.worldToLocal(Se.clone()).sub(U.worldToLocal(ie.clone())))}}let s=[...i.n["Man carrying partner"]||[],...i.n["Carried woman"]||[]];e.geometry.computeBoundingSphere();let r=e.geometry.boundingSphere.radius,a=new Ys(r,5),o=a.attributes.position,c=Z();for(let J=0;J<o.count;J++){c.fromBufferAttribute(o,J);let U=c.clone().normalize(),Te=1+.16*Math.sin(U.x*5.1+1.3)*Math.cos(U.y*4.3)+.09*Math.sin(U.z*9.7+U.x*3.1)+.05*Math.sin(U.y*17.3+U.z*11.1);c.copy(U).multiplyScalar(r*Te),o.setXYZ(J,c.x,c.y,c.z)}a.computeVertexNormals(),e.geometry=a,e.children.length=0,e.material=gt(new j("#4a3330"),new j("#1c1218"),i),e.add(new Me(a,i.hull));let l=new Me(a,new mt({transparent:!0,blending:Dn,depthWrite:!1,uniforms:{c:{value:new j(4,1.3,.35)}},vertexShader:"varying float f; void main(){ vec3 n = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position * 1.06, 1.0); f = pow(1.0 - abs(dot(n, normalize(-mv.xyz))), 2.2); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; varying float f; void main(){ gl_FragColor = vec4(c * step(0.25, f) * (0.35 + f), 1.0); }"}));e.add(l);let h=l.material.clone();h.uniforms={c:{value:new j(3.2,2.2,.5)}},n.forEach((J,U)=>{if(J.userData.v=Z(),J.userData.off=Z(),U%2)return;let Te=J.isMesh?J:null;if(J.traverse(Pe=>{!Te&&Pe.isMesh&&(Te=Pe)}),!Te)return;Te.geometry.computeBoundingSphere();let he=Te.geometry.boundingSphere.radius/r*(.8+U%3*.25);Te.geometry=a.clone().scale(he,he,he),Te.children.length=0,Te.material=e.material,Te.add(new Me(Te.geometry,i.hull),new Me(Te.geometry,h)),J.userData.v=Z(),J.userData.off=Z()}),e.scale.multiplyScalar(1.7);let u=new Tn("#ff7a3d",14,16,2);e.add(u);let d=Ft?60:140,f=new Float32Array(d*3),m=Array.from({length:d},(J,U)=>U/d),b=new at;b.setAttribute("position",new it(f,3));let g=new ai(b,new Ai({color:new j(3.5,1.2,.3),map:of,size:.35,transparent:!0,depthWrite:!1,blending:Dn}));g.frustumCulled=!1,i.scene.add(g);let p=Array.from({length:d},()=>Z(Math.random()-.5,Math.random()-.5,Math.random()-.5)),v=gt(new j("#f4e9dc"),new j("#c7a99e"),i);t.forEach(J=>J.traverse(U=>{U.isMesh&&U.material.type!=="MeshBasicMaterial"&&(U.material=v)}));let x=Eo(i,e.position,5.5,"#ff7a3a"),_=new j(i.cfg.tint).multiplyScalar(1.6*i.cfg.shadeK),E=i.toonVC(i,_),w=[],T=[];(i.n["Avenue block"]||[]).forEach((J,U)=>{J.updateMatrixWorld(!0);let Te=[];J.traverse(be=>{be.isMesh&&be.material!==i.hull&&Te.push(be)});let he=new Ge;Te.forEach(be=>{be.geometry.computeBoundingBox(),he.union(be.geometry.boundingBox.clone().applyMatrix4(be.matrix))});let Pe=he.getSize(Z()),ne=Pe.x>9?3:2,De=Pe.z>7?2:1,we=yt.clamp(Math.round(Pe.y/3.2),3,7),C={},S=(Te[0]?.material.color||new j(.6,.6,.6)).clone(),I=new j("#2a3350"),V=S.clone().multiplyScalar(1.12),q=(be,ie,Se)=>{let Ne=ie.toNonIndexed(),Oe=Ne.attributes.position,ue=Ne.attributes.normal;for(let pe=0;pe<Oe.count;pe++)be.p.push(Oe.getX(pe),Oe.getY(pe),Oe.getZ(pe)),be.n.push(ue.getX(pe),ue.getY(pe),ue.getZ(pe)),be.c.push(Se.r,Se.g,Se.b)};for(let be=0;be<ne;be++)for(let ie=0;ie<we;ie++)for(let Se=0;Se<De;Se++){let Ne=C[be+","+ie+","+Se]={gx:be,gy:ie,gz:Se,p:[],n:[],c:[]},Oe=Pe.x/ne,ue=Pe.y/we,pe=Pe.z/De,xe=he.min.x+(be+.5)*Oe,de=he.min.y+(ie+.5)*ue,me=he.min.z+(Se+.5)*pe,Ae=.9+(be*7+ie*3+Se)%3*.05;q(Ne,new ln(Oe*.985,ue*.985,pe*.985).translate(xe,de,me),S.clone().multiplyScalar(Ae));let Le=Math.max(1,Math.round(ue/1.15)),He=[];be===0&&He.push([-1,0]),be===ne-1&&He.push([1,0]),Se===0&&He.push([0,-1]),Se===De-1&&He.push([0,1]),He.forEach(([ke,Ue])=>{let _e=ke?pe:Oe,H=Math.max(1,Math.round(_e/1.3));for(let oe=0;oe<Le;oe++)for(let ae=0;ae<H;ae++){let Re=(ae+.5)/H-.5,ye=de-ue/2+(oe+.55)*ue/Le,Je=Math.min(.62,_e/H*.55),ht=Math.min(.72,ue/Le*.55),et=new ln(ke?.06:Je,ht,ke?Je:.06).translate(ke?xe+ke*Oe*.5:xe+Re*_e,ye,Ue?me+Ue*pe*.5:me+Re*_e);q(Ne,et,I),q(Ne,new ln(ke?.1:Je*1.2,.06,ke?Je*1.2:.1).translate(ke?xe+ke*Oe*.5:xe+Re*_e,ye-ht/2-.04,Ue?me+Ue*pe*.5:me+Re*_e),V)}})}for(;J.children.length;)J.remove(J.children[0]);let re={};for(let be in C){let ie=C[be],Se=Z((ie.gx+.5)/ne*Pe.x+he.min.x,(ie.gy+.5)/we*Pe.y+he.min.y,(ie.gz+.5)/De*Pe.z+he.min.z);for(let pe=0;pe<ie.p.length;pe+=3)ie.p[pe]-=Se.x,ie.p[pe+1]-=Se.y,ie.p[pe+2]-=Se.z;let Ne=new at;Ne.setAttribute("position",new Qe(ie.p,3)),Ne.setAttribute("normal",new Qe(ie.n,3)),Ne.setAttribute("color",new Qe(ie.c,3));let Oe=new Me(Ne,E);Oe.castShadow=Oe.receiveShadow=!0,Oe.position.copy(Se),Oe.add(new Me(Yt(Ne),i.hull)),J.add(Oe);let ue={m:Oe,b:U,gx:ie.gx,gy:ie.gy,gz:ie.gz,home:Se.clone(),hq:Oe.quaternion.clone(),v:Z(),w:Z(),st:0};w.push(ue),re[U+":"+be]=ue}T.push({bld:J,ground:he.min.y,grid:re,top:he.max.y})});let A=36,y=[],M=new Ys(.5,1),D=gt(new j("#efe6da"),new j("#b9a9a4"),i);for(let J=0;J<A;J++){let U=new Me(M,D);U.visible=!1,i.scene.add(U),y.push({m:U,a:1,v:Z()})}let N=0,O=(J,U)=>{let Te=y[N++%A];Te.m.position.copy(J),Te.a=0,Te.s=U,Te.v.set((Math.random()-.5)*1.5,1+Math.random(),(Math.random()-.5)*1.5),Te.m.visible=!0};i.fx.push(()=>{let J=Math.min(.033,i.dt||.016);y.forEach(U=>{if(U.a>=1){U.m.visible=!1;return}U.a+=J*.7,U.m.position.addScaledVector(U.v,J),U.m.scale.setScalar(U.s*Math.sin(Math.min(1,U.a)*Math.PI)*(1+U.a))})});let L=w.map(J=>J.m),F=J=>T[J.b].grid[J.b+":"+J.gx+","+(J.gy-1)+","+J.gz],k=Z(),Y=(J,U,Te,he)=>{let Pe=0;return w.forEach(ne=>{if(ne.b!==J||ne.st)return;let De=ne.home.distanceTo(U);De<Te&&(ne.st=1,Pe++,ne.v.copy(ne.home).sub(U).normalize().multiplyScalar(he*(1-De/Te)+1).add(Z(0,he*.35,0)),ne.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(6),Pe%2&&O(ne.m.getWorldPosition(Z()),.8+Math.random()*1.4))}),Pe&&(i.lastBreak=i.t),Pe},W=0,B=T[W],$=w.find(J=>J.b===W),X=Z($?$.home.x:0,B?B.ground+(B.top-B.ground)*.7:0,$?$.home.z:0),fe=B?B.bld.localToWorld(X.clone()):Z(),z=fe.clone().add(Z(-13,18,-26)),K=J=>T[J.b].bld.localToWorld(J.home.clone()),ce=T.map((J,U)=>U).sort((J,U)=>{let Te=he=>{let Pe=w.find(ne=>ne.b===he);return Pe?K(Pe).distanceTo(fe):0};return Te(J)-Te(U)}),le=.3,Q=.7,ge={};ce.forEach((J,U)=>ge[J]=U),w.forEach(J=>{let U=T[J.b],Te=Math.max(...w.filter(ne=>ne.b===J.b).map(ne=>ne.gy))+1,he=le+ge[J.b]/Math.max(1,T.length)*(Q-le)*.8,Pe=(Te-1-J.gy)/Te;J.thr=J.b===W?le+(J.home.distanceTo(X)<3.4?0:.02+Pe*.07):he+Pe*.08+(J.gx*7+J.gz*3)%5*.006});let ve=!1,Ee=0;i.update=(J,U,Te,he)=>{let Pe=Math.min(.033,i.dt||.016),ne=yt.clamp((U-.04)/(le-.04),0,1),De=ne*ne;e.visible=x.visible=ne>0&&ne<1,e.position.lerpVectors(z,fe,De),e.rotation.x=J*1.4,e.rotation.y=J*.9,x.position.copy(e.position),x.scale.setScalar(4.5+Math.sin(J*9)*.4);let we=fe.clone().sub(z).normalize();t.forEach((I,V)=>{I.position.copy(e.position).addScaledVector(we,-(V+1)*.95*(.4+De)),I.scale.copy(I.userData.s0).multiplyScalar(.6+V*.09),I.visible=e.visible});for(let I=0;I<d;I++){m[I]+=Pe*1.6,m[I]>1&&(m[I]-=1);let V=m[I],q=e.position.clone().addScaledVector(we,-V*9*(.3+De)).addScaledVector(p[I],V*2.2);f.set(e.visible?[q.x,q.y,q.z]:[0,-999,0],I*3)}b.attributes.position.needsUpdate=!0,!ve&&U>=le&&Ee<le+.05&&(ve=!0,i.flash=.6,i.shake=1.2),U<le-.02&&(ve=!1),Ee=U;let C=0;for(let I of w){let V=U>=I.thr;if(V&&I.st===0){I.st=1;let re=I.home.clone().sub(I.b===W?X:Z(I.home.x,I.home.y+4,I.home.z)).normalize(),be=I.b===W&&I.home.distanceTo(X)<3.4?9:1.6;I.v.copy(re).multiplyScalar(be).add(Z((Math.random()-.5)*1.5,be*.3,(Math.random()-.5)*1.5)),I.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(I.b===W?6:3),Math.random()<.35&&O(I.m.getWorldPosition(Z()),.8+Math.random()*1.4),i.lastBreak=i.t}if(I.st===0)continue;if(!V){C++,I.m.position.lerp(I.home,.14),I.m.quaternion.slerp(I.hq,.14),I.m.position.distanceTo(I.home)<.02&&(I.m.position.copy(I.home),I.m.quaternion.copy(I.hq),I.st=0);continue}I.v.y-=9.8*Pe,I.m.position.addScaledVector(I.v,Pe),I.m.rotateX(I.w.x*Pe),I.m.rotateY(I.w.y*Pe),I.m.rotateZ(I.w.z*Pe);let q=T[I.b].ground+.5;I.m.position.y<q&&(I.m.position.y=q,I.v.y*=-.25,I.v.x*=.6,I.v.z*=.6,I.w.multiplyScalar(.6)),I.m.visible=I.m.getWorldPosition(k).distanceTo(i.cam.position)>5.5}for(let I of w)I.st===0&&(I.m.visible=!0);i.rewinding=C>0,Math.abs(Te)>6&&U>le&&(i.shake=Math.max(i.shake||0,Math.min(.6,Math.abs(Te)*.02)));let S=he?Gr(i,he):null;n.forEach((I,V)=>{let q=I.userData;if(I.rotation.x=J*(.5+V%5*.2)+q.off.x,I.rotation.y=J*(.3+V%3*.3),S){let re=I.getWorldPosition(k),be=S.ray.closestPointToPoint(re,Z()),ie=be.distanceTo(re);if(ie<2.2){let Se=re.clone().sub(be).normalize().multiplyScalar((2.2-ie)*.9+Math.hypot(he.vx,he.vy)*40);q.v.add(Se.multiplyScalar(Pe*6))}}q.off.addScaledVector(q.v,Pe),q.v.multiplyScalar(.93),q.off.multiplyScalar(.985),I.position.set(q.p0.x+q.off.x,q.p0.y+Math.sin(J*1.3+V)*.25+q.off.y,q.p0.z+q.off.z)}),s.forEach(I=>{I.position.y=I.userData.p0.y+Math.abs(Math.sin(J*6))*.07})}},"09"(i){ch(i,i.cfg.dust,90,.5),Mo(i,"Moon window","#9fb3ff",3,.12);let e=["Mobile crossbar","Mobile thread","Hanging mobile star"].flatMap(l=>i.n[l]||[]),t=(i.n["Mobile crossbar"]||[])[0],n=new pt;t&&n.position.copy(Xe(t)),i.scene.add(n),e.forEach(l=>n.attach(l));let s=(i.n["Night light"]||[])[0],r=new Tn("#ffb35a",3,3.5,2);s&&r.position.copy(Xe(s)).add(new R(.2,.3,.3)),i.scene.add(r);let a=(i.n["Parent leaning over crib"]||[])[0],o=i.root.getObjectByName("Crib"),c=i.root.getObjectByName("Crib mattress");if(a?.userData.mannequin&&o){let l=a.userData.mannequin,h=new Ge().setFromObject(c||o),u=h.getCenter(Z());c&&(h.max.y+=.45,h.expandByVector(Z(.06,0,.06))),i.scene.updateMatrixWorld(!0);let d=l.getWorldPosition(Z()).sub(u).setY(0).normalize(),f=()=>{l.updateMatrixWorld(!0);let m=new Ge().setFromObject(l);return m.min.y=Math.max(m.min.y,h.max.y-.25),m.intersectsBox(h)};for(let m=0;m<30&&f();m++)l.position.add(l.parent.worldToLocal(l.getWorldPosition(Z()).addScaledVector(d,.03)).sub(l.position));l.position.add(l.parent.worldToLocal(l.getWorldPosition(Z()).addScaledVector(d,-.02)).sub(l.position))}c&&di("floorCheer",.8).then(l=>{let h=new Ge().setFromObject(c),u=h.getCenter(Z()),d=new j("#f4e8ec"),f=gt(d,d.clone().multiplyScalar(i.cfg.shadeK).multiply(new j(i.cfg.tint).multiplyScalar(1.6)),i);f.map=rs(l.map);let m=new Me(l.surface,f);m.add(new Me(Yt(l.surface),i.hull)),m.castShadow=!0;let b=new vt;b.add(m),m.rotation.x=-Math.PI/2,m.position.z=.15,b.position.set(u.x,h.max.y+.05,u.z);let g=h.getSize(Z());b.rotation.y=g.x>g.z?Math.PI/2:0,i.scene.add(b),i.baby=b}),i.update=l=>{i.baby&&i.baby.scale.setScalar(1+Math.sin(l*1.6)*.015),n.rotation.y=l*.5;let h=.9+.1*Math.sin(l*2.3)+(Math.random()-.5)*.04;r.intensity=3*h,i.halos.forEach(u=>u.scale.setScalar(u.userData.s*h)),a&&(a.position.y=a.userData.p0.y+Math.sin(l*1.2)*.012)}},10(i){Mo(i,"Kitchen window","#ffd9a0",3.4,.16);let e=["Older man","Older woman","Hair bun"].flatMap(c=>i.n[c]||[]);{let[c,l]=["Older man","Older woman"].map(h=>i.n[h]?.[0]?.userData.mannequin);if(c&&l){i.scene.updateMatrixWorld(!0);let h=c.getWorldPosition(Z()),u=l.getWorldPosition(Z()),d=h.clone().lerp(u,.5),f=u.clone().sub(h).setY(0);f.lengthSq()<1e-6&&f.set(1,0,0),f.normalize();let m=new Ge().setFromObject(c).getSize(Z()),b=Math.max(m.x,m.z,.3)*.5;[[c,-1],[l,1]].forEach(([g,p])=>{let v=d.clone().addScaledVector(f,p*b*.66);v.y=g.getWorldPosition(Z()).y,g.position.copy(g.parent.worldToLocal(v));let x=Math.atan2(-p*f.x,-p*f.z),_=g.parent.getWorldQuaternion(new We).invert();g.quaternion.copy(_.multiply(new We().setFromAxisAngle(Z(0,1,0),x)))})}}let t=e.reduce((c,l)=>c.add(Xe(l)),new R).multiplyScalar(1/Math.max(1,e.length));t.y=i.box.min.y;let n=new pt;n.position.copy(t),i.scene.add(n),e.forEach(c=>n.attach(c));let s=(i.n["Kitchen pendant"]||[])[0],r=new pt;s&&(r.position.set(s.position.x,i.box.max.y-.05,s.position.z),i.scene.add(r),r.attach(s),i.halos.forEach(c=>r.attach(c)));let a=(i.n.Kettle||[])[0],o=[];if(a){let c=Xe(a),l=new Ys(.06,0),h=new dt({color:"#fff4e6",transparent:!0});for(let u=0;u<7;u++){let d=new Me(l,h.clone());d.userData.o=u/7,d.userData.base=c.clone().add(new R(.08,.12,0)),i.scene.add(d),o.push(d)}}i.update=c=>{n.rotation.y=Math.sin(c*.6)*.45,n.position.y=t.y+Math.abs(Math.sin(c*1.2))*.015,r.rotation.z=Math.sin(c*.9)*.05,o.forEach(l=>{let h=(c*.35+l.userData.o)%1;l.position.copy(l.userData.base).add(new R(Math.sin(h*6+l.userData.o*9)*.05,h*.7,0)),l.scale.setScalar(.6+h*1.8),l.material.opacity=(1-h)*.85})}},11(i){let e=i.n["Airborne leaf"]||[],t=(i.n["Autumn tree"]||[])[0],n=e[0],s;n?.traverse(b=>{b.isMesh&&b.material.type!=="MeshBasicMaterial"&&!s&&(s=b)});let r=Ft?40:90,a;s&&(a=new Un(s.geometry,s.material,r),a.castShadow=!0,i.scene.add(a));let o=t?new Ge().setFromObject(t):i.box,c=Array.from({length:r},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6,.5+Math.random()]),l=new Ve,h=new We,u=new Ht,d=new R,f=n?n.scale.clone():new R(1,1,1),m=.1;i.update=(b,g,p,v)=>{if(m+=(yt.clamp(v?v.vx*14:0,-.6,.6)+.1-m)*.04,t&&(t.rotation.z=t.userData.r0.z+Math.sin(b*.8)*.015+m*.01),e.forEach((_,E)=>{_.rotation.x=Math.sin(b*.7+E)*.9,_.position.y=_.userData.p0.y-(b*.3+E*.1)%1*1.5}),!a)return;let x=o.max.y-i.box.min.y;for(let _=0;_<r;_++){let E=c[_],w=(b*.07*E[4]+E[1])%1;d.set(o.min.x+E[0]*(o.max.x-o.min.x)+Math.sin(b*1.5+E[3])*.3+w*m*4,o.max.y-w*x,o.min.z+E[2]*(o.max.z-o.min.z)),u.set(Math.sin(b*.9*E[4]+E[3])*1.1+E[3],b*.35+E[3],Math.sin(b*.6+E[3]*2)*.8),h.setFromEuler(u),l.compose(d,h,f),a.setMatrixAt(_,l)}a.instanceMatrix.needsUpdate=!0}},12(i){let e=[...i.n["Man on parapet"]||[],...i.n["Woman on parapet"]||[]],t=[new j("#7d8fd0"),new j("#a98ac4")],n=[new j("#f7c27a"),new j("#f07a4a")];i.update=(s,r)=>{let a=Math.min(1,Math.max(0,r)),o=.55-a*.45;oy(i,new R(-.6,o,-.8)),i.sun.color.set("#ffd2a0").lerp(new j("#ff7a4a"),a),i.U.sunC.value.copy(i.sun.color),Math.abs((i.lastK??-1)-a)>.01&&(i.lastK=a,i.sky.userData.paint("#"+t[0].clone().lerp(t[1],a).getHexString(),"#"+n[0].clone().lerp(n[1],a).getHexString())),e.forEach((c,l)=>c.rotation.y=c.userData.r0.y+Math.sin(s*.4+l*2)*.04)}},13(i){let t=(i.n["Table candle"]||[]).map(o=>{let c=new Tn("#ffb050",1.6,2.2,2);return c.position.copy(Xe(o)).add(Z(0,.15,0)),i.scene.add(c),c}),n=(i.n["Wine glass neon"]||[])[0],s=(i.n["Man at entrance"]||[])[0],r=i.root.getObjectByName("Woman at table"),a=i.root.getObjectByName("Window table");if(s&&r&&a){let o=new Ge().setFromObject(r),c=Xe(a),l=o.getCenter(Z()),h=Z(l.x,o.max.y-.14,l.z),u=i.basePos.clone().sub(l).setY(0).normalize(),d=l.clone().addScaledVector(u,1.05);d.y=s.userData.p0.y,i.fin={man:s,door:s.userData.p0.clone(),seat:d,head:h}}i.update=o=>{if(t.forEach((c,l)=>{c.intensity=1.4+Math.sin(o*13+l)*.2+Math.sin(o*23+l*3)*.15}),i.halos.forEach(c=>c.material.opacity=.22+Math.sin(o*11+c.userData.ph)*.06),n&&(n.visible=!(Math.sin(o*1.3)>.97&&Math.random()>.4)),i.fin){let c=i.fin,l=i.walk||0,h=i.sit||0;s.position.lerpVectors(c.door,c.seat,l),s.position.y+=(l>0&&l<1?Math.abs(Math.sin(o*7))*.03:0)-h*.42;let u=(l<1?c.seat.clone().sub(c.door):c.head.clone().sub(c.seat)).setY(0);if(l>0&&(s.rotation.y=Math.atan2(u.x,u.z)),s.userData.sitMannequin){let d=h>.5;s.userData.sitMannequin.visible=d,s.userData.mannequin.visible=!d,d&&(s.position.y+=h*.42)}}}},14(i){i.scene.traverse(y=>{/^(Screen miniature simulation|Clock colon|Seven segment)/.test(y.name)&&(y.visible=!1)}),Object.keys(i.n).forEach(y=>{/^(Seven segment|Clock colon|Screen miniature)/.test(y)&&i.n[y].forEach(M=>M.visible=!1)}),i.halos.forEach(y=>y.visible=!1),i.halos.length=0;{let y=i.root.getObjectByName("Phone");y&&(y.position.x-=.16,y.position.z+=.2,y.rotation.y+=.22,i.scene.updateMatrixWorld(!0))}let e=()=>window.AKAI||{},t=document.createElement("canvas");t.width=1200,t.height=2400;let n=t.getContext("2d"),s="night",r=()=>{n.setTransform(2,0,0,2,0,0);let y=s==="day",M=n.createLinearGradient(0,0,0,1200);M.addColorStop(0,"#1d2550"),M.addColorStop(1,"#0b0f24"),n.fillStyle=M,n.fillRect(0,0,600,1200),n.fillStyle="#eef2ff",n.textAlign="center",n.font="500 34px Geist, system-ui, sans-serif",n.fillText(e().date?.()||"Thursday, October 15",300,190),n.font="500 190px Geist, system-ui, sans-serif",n.fillText(e().bare?.()||(y?"16:04":"3:07"),300,380),e().city&&(n.font="500 28px Geist, system-ui, sans-serif",n.fillStyle="rgba(238,242,255,.8)",n.fillText("\u25CF "+e().city,300,440));let D=(N,O,L)=>{n.fillStyle="rgba(240,244,255,.14)",n.beginPath(),n.roundRect(40,N,520,150,34),n.fill(),a.complete&&a.naturalWidth&&(n.save(),n.beginPath(),n.roundRect(70,N+30,44,44,10),n.clip(),n.drawImage(a,70,N+30,44,44),n.restore()),n.textAlign="left",n.fillStyle="#eef2ff",n.font="600 28px Geist, system-ui, sans-serif",n.fillText(O,126,N+62),n.font="400 26px Geist, system-ui, sans-serif",n.fillStyle="rgba(238,242,255,.8)",n.fillText(L[0],70,N+104),n.fillText(L[1],70,N+136)};y?(D(520,"Akai Ito \xB7 now",["Dinner with Mia, 19:30.","Bar Elda. She said yes."]),D(700,"Google Calendar",["Tonight, 19:30 \u2013 21:30","Bar Elda"+(e().city?", "+e().city:"")])):(D(520,"Akai Ito \xB7 now",["Your twin found someone.","9,412 of 10,000 lives together."]),D(700,"Akai Ito \xB7 2 min ago",["Thursday, 19:30 is already","in your calendar."]))},a=new Image;a.src="brand/icon.png?v=mno",a.onload=()=>{r(),o.needsUpdate=!0},r();let o=new jt(t);o.colorSpace=Ye,o.anisotropy=8,document.fonts?.ready.then(()=>{r(),o.needsUpdate=!0});let c=document.createElement("canvas");c.width=512,c.height=200;let l=c.getContext("2d"),h=y=>{l.fillStyle="#0d1022",l.fillRect(0,0,512,200),l.fillStyle="#1aa3d9",l.textAlign="center",l.textBaseline="middle",l.font="600 150px Geist, system-ui, sans-serif";let M=e().lcd?.()||(s==="day"?"16:04":"03:07");l.fillText(y?M:M.replace(":"," "),256,108)};h(!0);let u=new jt(c);u.colorSpace=Ye;let d=(y,M,D,N,O)=>{let L=i.root.getObjectByName(y);if(!L)return;let F=L.isMesh?L:null;if(F||L.traverse(ge=>{ge.isMesh&&!F&&(F=ge)}),!F)return;F.geometry.computeBoundingBox();let k=F.geometry.boundingBox,Y=k.getSize(Z()),W=k.getCenter(Z()),B=[0,1,2].sort((ge,ve)=>Y.getComponent(ge)-Y.getComponent(ve)),$=ge=>Z().setComponent(ge,1),X=$(B[0]),fe=$(O?B[1]:B[2]),z=$(O?B[2]:B[1]),K=X.clone().transformDirection(F.matrixWorld),ce=W.clone().applyMatrix4(F.matrixWorld);K.dot(i.basePos.clone().sub(ce))<0&&X.negate(),z.clone().cross(fe).dot(X)<0&&z.negate(),N&&(z.negate(),fe.negate());let le=new Ve().makeBasis(z,fe,X).scale(Z(Y.getComponent(O?B[2]:B[1])*.94,Y.getComponent(O?B[1]:B[2])*.94,1)).setPosition(W.clone().addScaledVector(X,Y.getComponent(B[0])/2+8e-4)),Q=new Me(new Bt(1,1),new dt({map:M,color:new j(D,D,D)}));return Q.applyMatrix4(le.premultiply(F.matrixWorld)),i.scene.add(Q),Q};i.screenPlane=d("Inset screen",o,1.15,!0),i.screenMat=i.screenPlane?.material,i.lockTex=o,d("Clock face",u,1.25,!1,!0);let f=i.root.getObjectByName("Inset screen"),m={night:[["Akai Ito \xB7 now","Your twin found someone."],["Mia, 27","9,412 of 10,000 lives together"],["Akai Ito","Dinner is booked. Tonight, 19:30."]],day:[["Dinner with Mia","Tonight, 19:30 \u2013 21:30"],["Bar Elda","Table by the window"],["Akai Ito","She already said yes."]]},b=(y,M)=>{let D=document.createElement("canvas");D.width=640,D.height=200;let N=D.getContext("2d");N.fillStyle="#fbfaf7",N.beginPath(),N.roundRect(8,8,624,184,46),N.fill(),N.strokeStyle="#111113",N.lineWidth=7,N.stroke(),a.complete&&a.naturalWidth&&(N.save(),N.beginPath(),N.roundRect(40,46,108,108,26),N.clip(),N.drawImage(a,40,46,108,108),N.restore()),N.fillStyle="#111113",N.font="600 44px Geist, system-ui, sans-serif",N.fillText(y,176,92),N.fillStyle="#55545a",N.font="500 34px Geist, system-ui, sans-serif",N.fillText(M,176,144);let O=new jt(D);return O.colorSpace=Ye,O.anisotropy=8,O},g={opacity:1},p=[0,1,2].map(y=>{let M=new dt({transparent:!0,depthWrite:!1}),D=new Me(new Bt(.16,.05),M);return D.visible=!1,D.frustumCulled=!1,D.renderOrder=6,i.scene.add(D),tn(i,D),{m:D,face:M,key:""}}),v=Z(),x=Z(),_=Z(),E=Z(),w=Z(),T=-1,A=!0;i.update=y=>{let M=i.panel?.closest(".finale")?"day":"night",D=new Date().getMinutes();(M!==s||D!==T)&&(s=M,T=D,r(),o.needsUpdate=!0,h(A),u.needsUpdate=!0);let N=y%1<.5;N!==A&&(A=N,h(A),u.needsUpdate=!0);let O=!1;p.forEach((L,F)=>{if(L.m.visible=!!O,!O)return;let k=s+F+(e().city||"");L.key!==k&&(L.key=k,L.face.map?.dispose(),L.face.map=b(...m[s][F]),L.face.needsUpdate=!0),i.pushT=(i.pushT||0)+(F===0?i.dt||.016:0);let Y=yt.smoothstep(i.pushT-.6-F*1.1,0,.6),W=0;i.cam.getWorldDirection(x),_.set(1,0,0).applyQuaternion(i.cam.quaternion),E.set(0,1,0).applyQuaternion(i.cam.quaternion),f.getWorldPosition(w),v.copy(i.cam.position).addScaledVector(x,.95).addScaledVector(_,0).addScaledVector(E,.16-F*.07),L.m.position.lerpVectors(w,v,Y),L.m.quaternion.copy(i.cam.quaternion),L.m.rotateZ((F-1)*.06+Math.sin(y*1.3+F)*.02),L.m.rotateX(-.25*(1-Y)),L.m.scale.setScalar(.2+Y*.45);let B=Math.min(1,Y*2)*(1-W);L.face.opacity=g.opacity=B,L.m.visible=B>.01})},addEventListener("akai:city",()=>{r(),o.needsUpdate=!0})},17(i){let e=i.n.Character[0],t=i.mats.red;i.drag=0,i.update=(n,s,r,a)=>{i.drag+=((a?a.x*1.4:0)-i.drag)*.06,e.rotation.y=e.userData.r0.y+n*.35+i.drag,t&&t.color.copy(t.userData.base).multiplyScalar(.7+.5*Math.pow(.5+.5*Math.sin(n*3),3))}},21(i){let e=i.n["Capsule occupant"]||[],t=i.n["Capsule light ring"]||[],n=i.n["Capsule glass enclosure"]||[];t.forEach(f=>f.traverse(m=>{m.isMesh&&(m.material=m.material.clone(),m.userData.base=m.material.color.clone())}));let s=i.mats.red;i.scene.updateMatrixWorld(!0);let r=i.box.min.y+.02,a=new on(Z(0,1,0),-r),o=Z(),c=Z(),l=f=>new Ht().setFromQuaternion(f.getWorldQuaternion(new We),"YXZ").y,h=e.map(f=>{let m=f.userData.mannequin||f,b=m.getWorldPosition(Z()),g=null,p=1.5;return n.forEach(v=>{let x=Xe(v).setY(0).distanceTo(b.clone().setY(0));x<p&&(p=x,g=v)}),{o:f,m,p:b,off:u(m)-l(f),gl:g,lift:0,hop:0}});function u(f){return l(f)}let d=i.bc.clone().setY(r);c.copy(i.cam.position).setY(r),i.update=(f,m,b,g)=>{let p=g?Gr(i,g):null,v=p&&p.ray.intersectPlane(a,o)&&o.distanceTo(d)<40?o:i.cam.position.clone().setY(r);c.lerp(v,.12);let x=null,_=.9;p&&h.forEach(E=>{let w=p.ray.distanceToPoint(E.p.clone().add(Z(0,.7,0)));w<_&&(_=w,x=E)}),h.forEach((E,w)=>{let A=Math.atan2(c.x-E.p.x,c.z-E.p.z)-E.off-E.o.rotation.y;A=Math.atan2(Math.sin(A),Math.cos(A)),E.o.rotation.y+=A*Math.min(1,.08+w*.0015);let y=E===x?1:0;E.lift+=(y-E.lift)*.12,E.hop=y?Math.abs(Math.sin(f*7))*.06:E.hop*.85,E.o.position.y=E.o.userData.p0.y+E.hop,E.gl&&(E.gl.position.y=E.gl.userData.p0.y+E.lift*.9)}),t.forEach(E=>{let w=E.userData.p0.z,T=Math.max(0,Math.sin(f*2.4+w*.7));E.traverse(A=>{A.isMesh&&A.userData.base&&A.material.color.copy(A.userData.base).multiplyScalar(.45+(T>.7?1:T>.3?.5:0))})}),s&&s.color.copy(s.userData.base).multiplyScalar(.6+.7*Math.pow(Math.max(0,Math.sin(f*Math.PI*2)),6))}}};function fy(i,e){let t=new dt({color:i,side:Nt});return t.onBeforeCompile=n=>{n.uniforms.uBoil=as,n.vertexShader=`uniform float uBoil;
`+n.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);
      vec3 nV = normalize(normalMatrix * mat3(instanceMatrix) * normal);
      mvPosition.xyz += nV * (${e.toFixed(5)} * max(-mvPosition.z, 0.5));
      gl_Position = projectionMatrix * mvPosition;`)},t}uf.factory=async i=>{let{N:e,D:t,SD:n,beltZ:s,beltY:r,pitZ0:a,pitZ1:o,pitY:c}=Jt,l=Jt.L,h=()=>0,[u,d]=await Promise.all([di("sitTalk",1.74),di("carried",1.74)]),f=pe=>pe.clone().multiplyScalar(i.cfg.shadeK).multiply(new j(i.cfg.tint).multiplyScalar(1.6)),m=pe=>{let xe=new j(pe),de=gt(xe,f(xe),i);return de.map=rs(u.map),de},b=(pe,xe)=>{let de=new Me(pe.surface,xe);return de.castShadow=!0,de.add(new Me(Yt(pe.surface),i.hull)),de},g=cf(.085),p=gt(new j("#0b8fc4"),new j("#8a1712"),i),v=["#f6dfe4","#f3ecd8","#dff0e6","#ece0f4","#f8e2d6","#e0e7f6","#f4e6c6","#e8f4dc"],x=v.map(m),_=m(nr[ir().body]||"#ffffff");for(let pe=0;pe<e;pe++){let xe=b(u,_);xe.position.set(h(pe),0,-.5),i.scene.add(xe),await lf(xe,u.anchors,i,i.hull)}let E=(pe,xe,de,me=512,Ae=1)=>{let Le=document.createElement("canvas");Le.width=me,Le.height=128;let He=Le.getContext("2d"),ke=new jt(Le);ke.colorSpace=Ye;let Ue=new ns(new Ti({map:ke,transparent:!0,depthTest:!1,toneMapped:!1}));return Ue.renderOrder=20,Ue.draw=(_e,H=xe,oe=de)=>{if(Ue.userData.t===_e+H)return;Ue.userData.t=_e+H,He.clearRect(0,0,me,128),He.fillStyle=H,He.beginPath(),He.roundRect(8,14,me-16,100,50),He.fill(),He.lineWidth=6,He.strokeStyle="#111113",He.stroke(),He.fillStyle=oe;let ae=58;do He.font=`700 ${ae}px Geist, Arial, sans-serif`,ae-=2;while(He.measureText(_e).width>me-70&&ae>24);He.textAlign="center",He.textBaseline="middle",He.fillText(_e,me/2,66),ke.needsUpdate=!0},Ue.draw(pe),Ue.scale.set(me/512*.9*Ae,.225*Ae,1),i.scene.add(Ue),tn(i,Ue),Ue},w=E("you","#111113","#fbfaf7",300,1.5);w.position.set(h(0),1.55,-.5);let T=Array.from({length:e},(pe,xe)=>{let de=E("","#111113","#fbfaf7",420,1.5);return de.position.set(h(xe),1.85,s),de.visible=!1,de}),A=E("no match \xB7 0","#fbfaf7","#111113",640,2.4);A.position.set(0,1.6,(a+o)/2);let y=gt(new j("#0b8fc4"),new j("#9b1a14"),i),M=gt(new j("#c9c4dc"),new j("#8f88aa"),i),D=await new Promise(pe=>af.load("people/glove.glb",xe=>{let de=null;if(xe.scene.updateMatrixWorld(!0),xe.scene.traverse(ke=>{ke.isMesh&&!de&&(de=ke.geometry.clone().applyMatrix4(ke.matrixWorld))}),!de)return pe(null);de.deleteAttribute("uv"),de.deleteAttribute("color"),de.computeBoundingBox();let me=de.boundingBox,Ae=me.getCenter(Z()),Le=me.getSize(Z()),He=.42/Math.max(Le.x,Le.y,Le.z);de.translate(-Ae.x,-Ae.y,-Ae.z),de.scale(He,He,He),de.rotateX(Math.PI/2),de.computeVertexNormals(),pe(de)},void 0,()=>pe(null))),N=Array.from({length:e},(pe,xe)=>{let de=new vt;de.position.set(h(xe),.62,.7);let me=new vt,Ae=new Me(D||new bn(.2,18,14).scale(1,.9,1.1),y),Le=new Me(new bn(.08,12,10).scale(1,1.4,1),y),He=new Me(new Wn(.13,.15,.14,16).rotateX(Math.PI/2),gt(new j("#fbfaf7"),new j("#c9c4dc"),i));Le.position.set(.17,.06,.02),He.position.z=-.2,(D?[Ae]:[Ae,Le,He]).forEach(Ue=>{Ue.castShadow=!0,Ue.add(new Me(Yt(Ue.geometry),i.hull)),me.add(Ue)});let ke=new Me(new ln(.06,.06,1),M);return ke.position.z=-.5,ke.add(new Me(Yt(ke.geometry),i.hull)),de.add(ke,me),de.userData={fist:me,arm:ke,e:0},i.scene.add(de),de}),O=gt(new j("#ffffff"),f(new j("#ffffff")),i),L=Math.floor(l/n),F=Array.from({length:L},(pe,xe)=>{let de=new vt,me=new Me(new Wn(.22,.22,.06,18),O),Ae=new Me(new Wn(.04,.04,.3,8),O);return me.position.y=.3,Ae.position.y=.15,[me,Ae].forEach(Le=>{Le.castShadow=!0,Le.add(new Me(Yt(Le.geometry),i.hull)),de.add(Le)}),de.userData={k:xe,who:null},i.scene.add(de),de}),k=0,Y=[],W=[],B=()=>{let pe=Y.find(xe=>!xe.visible);if(!pe){pe=b(u,x[0]);let xe=new Me(g,p);u.anchors?.head&&(xe.position.copy(u.anchors.head).add(Z(.12,-.02,0)),xe.rotation.z=-.4),xe.add(new Me(Yt(g),i.hull)),pe.add(xe),pe.rotation.y=Math.PI,i.scene.add(pe),Y.push(pe)}return pe.material=x[k++%x.length],pe.visible=!0,pe},$=Ft?8:16,X=await Promise.all(Array.from({length:$},()=>vo("carried",1.74))),fe=rr(new j(i.cfg.line),Ft?.0019:.0015);X.forEach(pe=>{let xe=pe.mesh;xe.castShadow=!0,xe.frustumCulled=!1;let de=new Si(xe.geometry,fe);de.bind(xe.skeleton,xe.bindMatrix),de.frustumCulled=!1,xe.parent.add(de),pe.root.visible=!1,i.scene.add(pe.root)});let z=pe=>{let xe=X.find(me=>!me.root.visible);if(!xe){let me=re.shift();me&&(S(me.position.clone(),me.quaternion.clone(),me.userData.col),me.visible=!1),xe=X.find(Ae=>!Ae.root.visible)}let de=xe.root;return xe.mesh.material=pe,de.visible=!0,de.userData={v:Z(),w:Z(),vp:Z(),rig:xe,col:pe.color.clone(),t0:i.t,rest:0},Object.values(xe.bones).forEach(me=>{me.a.set(0,0),me.v.set(0,0)}),de.material=pe,de},K=new We,ce=Z(),le=(pe,xe)=>{let de=pe.userData,me=de.rig;ce.copy(de.v).sub(de.vp).divideScalar(Math.max(xe,.001)),de.vp.copy(de.v),ce.applyQuaternion(K.copy(pe.quaternion).invert());for(let Ae in me.bones){let Le=me.bones[Ae],He=Ae==="Head"?.04:Ae==="Spine"?.015:.05,ke=yt.clamp(-ce.x*He+de.w.z*.02,-3,3),Ue=yt.clamp(ce.z*He+de.w.x*.02,-3,3);Le.v.x+=(-28*Le.a.x-3.2*Le.v.x+ke*20)*xe,Le.v.y+=(-28*Le.a.y-3.2*Le.v.y+Ue*20)*xe,Le.a.x=yt.clamp(Le.a.x+Le.v.x*xe,-1.3,1.3),Le.a.y=yt.clamp(Le.a.y+Le.v.y*xe,-1.3,1.3),Le.b.rotation.z=Le.r0.z+Le.a.x,Le.b.rotation.x=Le.r0.x+Le.a.y}},Q=Ft?70:140,ge=gt(new j("#ffffff"),f(new j("#ffffff")),i);ge.map=rs(u.map);let ve=new Un(d.surface,ge,Q),Ee=new Un(Yt(d.surface),fy(new j(i.cfg.line),Ft?.0019:.0015),Q);ve.castShadow=!0,ve.receiveShadow=!0,i.scene.add(ve,Ee);let J=0,U=new Ve,Te=new We,he=new Ht,Pe=Z(1,1,1),ne=(pe,xe)=>c+.25+Math.min(.9,1.1*(J/Q))*Math.exp(-((pe/(l*.28))**2))*(1-Math.abs((xe-(a+o)/2)/((o-a)/2))*.5),De=[],we=[],C=new Ve().makeScale(0,0,0),S=(pe,xe,de)=>{let me=J%Q;De[me]=pe.clone(),we[me]=de.clone(),U.compose(pe,xe,Pe),ve.setMatrixAt(me,U),Ee.setMatrixAt(me,U),ve.setColorAt(me,de),J++,ve.count=Ee.count=Math.min(J,Q),ve.instanceMatrix.needsUpdate=Ee.instanceMatrix.needsUpdate=!0,ve.instanceColor&&(ve.instanceColor.needsUpdate=!0)};for(let pe=0;pe<(Ft?45:95);pe++){let xe=(Math.random()-.5)*(l-2),de=a+.5+Math.random()*(o-a-1);S(Z(xe,ne(xe,de),de),Te.setFromEuler(he.set(Math.random()*6,Math.random()*6,Math.random()*6)),new j(v[pe%v.length]))}let I=48197217;A.draw("no match \xB7 "+I.toLocaleString("en-US"));let V=2.1,q=.45,re=[],be=-1,ie=null,Se=!1,Ne=new on(Z(0,1,0),0),Oe=Z(),ue=(pe,xe)=>{let de=L*n,me=(pe+xe)*n;return me=((me+de/2)%de+de)%de-de/2,me};i.update=(pe,xe,de,me)=>{let Ae=Math.floor(pe/V),Le=pe%V/V*V,He=Ae+Math.min(1,Le/q)*(Le<q?(1-Math.cos(Le/q*Math.PI))/2:1);if(Ae!==be&&(be=Ae,F.forEach(oe=>{let ae=ue(oe.userData.k,Ae);if(!oe.userData.who&&ae<-.5&&(be===Ae&&!1||ae<-l/2+n*1.5||!i._filled)){let Re=B();oe.userData.who=Re,Re.userData={drop:i._filled?pe:-9,good:Math.random()<.08,pct:0,hitT:0}}}),i._filled=!0,N.forEach(oe=>oe.userData.e=0),T.forEach(oe=>oe.visible=!1)),F.forEach(oe=>{let ae=ue(oe.userData.k,He);oe.position.set(ae,r,s);let Re=oe.userData.who;if(!Re)return;let ye=pe-Re.userData.drop;Re.position.set(ae,r+.3+(ye<q?(1-ye/q)**2*3.6:0),s),Re.rotation.z=0}),Le>q)for(let oe=0;oe<e;oe++){let ae=h(oe),Re=F.find(Ct=>Math.abs(Ct.position.x-ae)<n*.4),ye=Re?.userData.who,Je=T[oe],ht=N[oe];if(!ye){Je.visible=!1;continue}let et=(Le-q)/(V-q);if(ye.userData.pct||(ye.userData.pct=ye.userData.good?90+Math.floor(Math.random()*9):2+Math.floor(Math.random()*70)),Je.visible=et>.15,et<.45?Je.draw("date #"+(48201337+Ae*e+oe).toLocaleString("en-US"),"#111113","#fbfaf7"):Je.draw(ye.userData.good?ye.userData.pct+"% \xB7 match":ye.userData.pct+"% \xB7 no",ye.userData.good?"#0b8fc4":"#fbfaf7",ye.userData.good?"#fbfaf7":"#111113"),ye.rotation.z=Math.sin(pe*9+oe)*.03*(et<.45?1:0),!ye.userData.good&&et>.62){let Ct=Math.min(1,(et-.62)/.06);if(ht.userData.e=Ct<1?Ct:Math.max(0,1-(et-.68)/.2),Ct>=1&&!ye.userData.hitT){ye.userData.hitT=pe,Re.userData.who=null,ye.visible=!1;let ut=z(ye.material);ut.position.copy(ye.position).add(Z(0,.4,0)),ut.quaternion.setFromEuler(he.set(-.6,Math.PI,0)),ut.userData.v.set((Math.random()-.5)*2.5,5.2+Math.random()*1.5,5.5+Math.random()*1.8),ut.userData.w.set(6+Math.random()*6,(Math.random()-.5)*6,(Math.random()-.5)*8),re.push(ut),I++,A.draw("no match \xB7 "+I.toLocaleString("en-US")),oe===0&&(i.shake=.5)}}ye.userData.good&&et>.7&&(ye.position.y+=(et-.7)*4,oe===0&&(i.flash=Math.max(i.flash,.2)),et>.95&&(Re.userData.who=null,ye.visible=!1))}N.forEach(oe=>{let ae=oe.userData.e;oe.userData.fist.position.z=ae*.55,oe.userData.arm.scale.z=.05+ae*.55,oe.userData.arm.position.z=-.2+ae*.55/2-.02});let ke=Math.min(.033,i.dt||.016),Ue=me?Gr(i,me):null,_e=!!me?.down;if(_e&&!Se&&Ue){let oe=null,ae=.9;re.forEach(Re=>{let ye=Ue.ray.distanceToPoint(Re.position);ye<ae&&(ae=ye,oe=Re)}),ie=oe,ie&&(Ne.constant=-(ie.position.y+.3),ie.userData.rest=0)}_e||(ie=null),Se=_e;let H=me?Math.hypot(me.vx,me.vy):0;if(Ue&&H>.004&&!ie){let oe=Z(1,0,0).applyQuaternion(i.cam.quaternion),ae=Z(0,1,0).applyQuaternion(i.cam.quaternion),Re=oe.multiplyScalar(me.vx*260).add(ae.multiplyScalar(Math.abs(me.vy)*160+3.5));re.forEach(ye=>{Ue.ray.distanceToPoint(ye.position)<.55&&(ye.userData.kick||0)<i.t-.25&&(ye.userData.kick=i.t,ye.userData.v.add(Re),ye.userData.v.y=Math.max(ye.userData.v.y,3.5),ye.userData.w.set(Math.random()*10-5,Math.random()*10-5,Math.random()*10-5),ye.userData.rest=0)});for(let ye=0;ye<ve.count;ye++){let Je=De[ye];if(!Je||Ue.ray.distanceToPoint(Je)>.5)continue;ve.setMatrixAt(ye,C),Ee.setMatrixAt(ye,C),ve.instanceMatrix.needsUpdate=Ee.instanceMatrix.needsUpdate=!0,De[ye]=null;let ht=x[Math.floor(Math.random()*x.length)],et=z(ht);et.position.copy(Je),et.quaternion.random(),et.userData.v.copy(Re),et.userData.vp.copy(Re),et.userData.v.y=Math.max(et.userData.v.y,4),et.userData.w.set(Math.random()*10-5,Math.random()*10-5,Math.random()*10-5),et.userData.kick=i.t,re.push(et);break}}for(let oe=re.length-1;oe>=0;oe--){let ae=re[oe],Re=ae.userData;ae===ie&&Ue&&Ue.ray.intersectPlane(Ne,Oe)?(Re.v.copy(Oe).sub(ae.position).multiplyScalar(10),ae.position.lerp(Oe,.35)):(Re.v.y-=9.8*ke,ae.position.addScaledVector(Re.v,ke)),ae.quaternion.premultiply(Te.setFromEuler(he.set(Re.w.x*ke,Re.w.y*ke,Re.w.z*ke)));let ye=ae.position.z>a&&ae.position.z<o&&Math.abs(ae.position.x)<l/2,Je=ye?ne(ae.position.x,ae.position.z):.15;ae.position.y<Je&&(ye||ae.position.z<a)&&(ae.position.y=Je,Re.v.y=Math.abs(Re.v.y)>2?-Re.v.y*.3:0,Re.v.x*=.6,Re.v.z*=.6,Re.w.multiplyScalar(.55),Math.abs(Re.v.y)<.1&&(Re.rest+=ke)),ae.position.z>o-.3&&(ae.position.z=o-.3,Re.v.z*=-.3),Math.abs(ae.position.x)>l/2-.3&&(ae.position.x=Math.sign(ae.position.x)*(l/2-.3),Re.v.x*=-.3),le(ae,ke),ae!==ie&&(Re.rest>3.5||ae.position.y<c-2)&&ye&&(S(ae.position.clone(),ae.quaternion.clone(),Re.col),ae.visible=!1,re.splice(oe,1))}T.forEach((oe,ae)=>oe.material.opacity=1),w.position.y=1.55+Math.sin(pe*2)*.03}};var wo=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},py=new Mn(-1,1,1,-1,0,1),hh=class extends at{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},my=new hh,To=class{constructor(e){this._mesh=new Me(my,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,py)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var df={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ff={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ar=class i extends wo{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new j(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new St(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new St(r,a,{type:In});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new St(r,a,{type:In});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=ff;this.highPassUniforms=lo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=df;this.copyUniforms=lo.clone(h.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new j,this.oldClearAlpha=1,this.basic=new dt,this.fsQuad=new To(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ar.BlurDirectionX=new Ce(1,0);ar.BlurDirectionY=new Ce(0,1);var gy={haze:{value:new j("#ecebe5")},hazeR:{value:new R(1e3,2e3,0)},rim:{value:new j("#ffffff")},sunV:{value:new R(-.4,1,.7).normalize()},sunC:{value:new j("#fffaf2")}},gf={U:gy},pf=(i,e)=>{let t=i?new j("#ffffff"):e.clone(),n=gt(t,t.clone().multiplyScalar(.62).lerp(new j("#9b8fc4"),.25),gf);return i&&(i.colorSpace=Ye,n.map=i),n};async function mf(i,e){let t=new es({canvas:i,alpha:!0,antialias:!0});t.setPixelRatio(Math.min(window.AKAI_LITE?1.5:2,devicePixelRatio||1)),t.outputColorSpace=Ye;let n=new hn,s=new Mt(26,1,.1,50),r=new Di("#fffaf2",2.2);r.position.set(-2,4,3),n.add(r,new to("#ffffff",.6));let a=e==="peek",o=await vo(a?"wave":"stand",1.74),c=o.bones,l=rr(new j("#111113"),(a?.0026:.0022)*(matchMedia("(pointer: coarse)").matches?1.45:1)),h=new Si(o.mesh.geometry,l);h.bind(o.mesh.skeleton,o.mesh.bindMatrix),h.frustumCulled=o.mesh.frustumCulled=!1,o.mesh.parent.add(h);let u=gt(new j("#ffffff"),new j("#cfc8e6"),gf);u.userData.texShade=1,u.map=rs(o.map),o.mesh.material=u;let d=o.root;n.add(d),d.updateMatrixWorld(!0);let f=new Ge().setFromObject(d),m=-f.min.y;d.position.y=m;let b=I=>o.mesh.skeleton.bones.find(V=>V.name===I),g=b("Head"),p=b("head_end")||g,v=b("neck")||g,x=b("Spine02")||b("Spine01")||v,_=b("LeftFoot"),E=b("RightFoot"),w=[],T=0,A=async()=>{let I=ir(),V=++T,q=ie=>ie.getWorldPosition(new R);for(let ie of["head"])I[ie]&&I[ie]!=="none"&&await Vr(I[ie],{c:new R,r:1,neck:new R},pf,l);if(V!==T)return;d.updateMatrixWorld(!0);let re={...yo(q(g),q(p),q(v)),feet:[{p:q(_)},{p:q(E)}]},be=[];{let ie=new j(nr[I.body]||"#ffffff");u.color.copy(ie),u.userData.shade.copy(ie.clone().multiplyScalar(.82).lerp(new j("#b9b0d6"),.4))}for(let[ie,Se]of[["head",g]]){let Ne=I[ie];if(!Ne||Ne==="none")continue;(await Vr(Ne,re,pf,l)).forEach((ue,pe)=>be.push([ue,Se||(pe?E:_)]))}V===T&&(w.forEach(ie=>ie.parent?.remove(ie)),w=[],be.forEach(([ie,Se])=>{n.add(ie),ie.updateMatrixWorld(!0),Se.attach(ie),w.push(ie)}))};A(),addEventListener("akai:twin",()=>A());let y=0,M=0,D=0,N=0,O=0,L=0,F=0,k=null,Y=0,W=0;addEventListener("pointermove",I=>{let V=window.__RECT?window.__RECT(i):i.getBoundingClientRect(),q=(I.clientX-(V.left+V.width/2))/(V.width/2),re=-(I.clientY-(V.top+V.height*.35))/(V.height/2);D=yt.clamp(D+(q-N)*2,-1.5,1.5),N=q,y=q,M=re,k!==null&&(W=(I.clientX-k)*.012,k=I.clientX)},{passive:!0}),a||(i.addEventListener("pointerdown",I=>{k=I.clientX}),addEventListener("pointerup",()=>k=null));let B=()=>{let I=i.clientWidth,V=i.clientHeight;!I||!V||(t.setSize(I,V,!1),s.aspect=I/V,a?(s.position.set(0,1.2,6.05),s.lookAt(0,1,0)):(s.position.set(0,.78,4.1),s.lookAt(0,.74,0)),s.updateProjectionMatrix())};B(),addEventListener("resize",B);let $={L:{a:0,v:0},R:{a:0,v:0}},X={L:{a:0,v:0},R:{a:0,v:0}},fe=0,z=performance.now(),K=0,ce=0,le=0,Q=(I,V,q,re=30,be=3,ie=1)=>(I.v+=(-re*I.a-be*I.v+V*re)*q,I.a=yt.clamp(I.a+I.v*q,-ie,ie),I.a),ge=new R,ve={head:g,body:x};d.updateMatrixWorld(!0);let Ee={},J=new We;for(let I of["LeftArm","RightArm"]){let V=c[I]?.b;if(!V)continue;let q=V.parent.getWorldQuaternion(new We).invert();Ee[I]={q0:V.quaternion.clone(),ax:new R(1,0,0).applyQuaternion(q).normalize()}}let U=new St(4,4,{samples:4}),Te=new St(4,4,{depthTexture:new Vs(4,4)}),he=new Za,Pe={tC:{value:U.texture},tN:{value:Te.texture},tD:{value:Te.depthTexture},px:{value:new Ce(1,1)},ink:{value:new j("#111113")},cn:{value:s.near},cf:{value:s.far}},ne=new hn,De=new Mn(-1,1,1,-1,0,1);ne.add(new Me(new Bt(2,2),new mt({uniforms:Pe,depthTest:!1,depthWrite:!1,blending:zn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D tC, tN, tD; uniform vec2 px; uniform vec3 ink; uniform float cn, cf; varying vec2 vUv;
      float lin(vec2 u){ float z = texture2D(tD, u).x * 2. - 1.; return 2. * cn * cf / (cf + cn - z * (cf - cn)); }
      vec4 nrm(vec2 u){ vec4 t = texture2D(tN, u); return vec4(t.xyz * 2. - 1., t.a); }
      void main(){ vec4 c = texture2D(tC, vUv); vec4 n0 = nrm(vUv); float d0 = lin(vUv), e = 0.;
        for (int i = 0; i < 4; i++) { vec2 o = i == 0 ? vec2(px.x, 0.) : i == 1 ? vec2(-px.x, 0.) : i == 2 ? vec2(0., px.y) : vec2(0., -px.y);
          vec4 n1 = nrm(vUv + o); float d1 = lin(vUv + o);
          if (n0.a > .5 && n1.a > .5) { e = max(e, smoothstep(.62, .35, dot(n0.xyz, n1.xyz))); e = max(e, smoothstep(.025, .06, abs(d1 - d0) / min(d0, d1))); } }
        vec3 rgb = mix(c.rgb, ink, e); float a = max(c.a, e * step(.5, n0.a)); gl_FragColor = vec4(rgb, a);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= gl_FragColor.a; }`})));let we=I=>I.material===l,C=I=>n.traverse(V=>{V.isMesh&&we(V)&&(V.visible=I)}),S=()=>{let I=t.getDrawingBufferSize(new Ce);(U.width!==I.x||U.height!==I.y)&&(U.setSize(I.x,I.y),Te.setSize(I.x,I.y),Pe.px.value.set(1.6/I.x,1.6/I.y)),t.setClearColor(0,0),t.setRenderTarget(U),t.clear(),t.render(n,s),C(!1),n.overrideMaterial=he,t.setRenderTarget(Te),t.clear(),t.render(n,s),n.overrideMaterial=null,C(!0),t.setRenderTarget(null),t.render(ne,De)};return{frame(I){let V=Math.max(0,Math.min(.05,(I-z)/1e3));if(z=I,fe+=V,D*=.9,O-=9.8*V,L=Math.max(0,L+O*V),L===0&&O<0&&(O=0),Y+=W,W*=.9,a){let q=yt.smoothstep(fe,0,.9),re=fe%6<2.6?1:.15;le=yt.lerp(0,innerWidth<700?-.55:-.62,q),d.position.x=le,d.rotation.z=.42*q,d.rotation.y=-.5*q+K*.3,c.RightForeArm&&(c.RightForeArm.b.rotation.z=c.RightForeArm.r0.z-(.75+.5*(.5+.5*Math.sin(fe*9))*re)*q)}else d.rotation.z+=(yt.clamp(-D*.12,-.25,.25)-d.rotation.z)*.1,d.rotation.y=Y+Math.sin(fe*.4)*.2;d.position.y=m+L;for(let[q,re]of[["L","LeftLeg"],["R","RightLeg"]]){let be=Q($[q],D*(q==="L"?.4:-.4)+O*.12,V);c[re]&&(c[re].b.rotation.x=c[re].r0.x-be*.3)}for(let[q,re]of[["L","LeftArm"],["R","RightArm"]]){if(a&&q==="R")continue;let be=Q(X[q],D*.6+O*.25+Math.sin(fe*1.7+(q==="L"?0:2))*.1,V,26,2.5,.9),ie=Ee[re];ie&&c[re].b.quaternion.copy(ie.q0).premultiply(J.setFromAxisAngle(ie.ax,be*.42))}if(K+=(yt.clamp(y,-1.2,1.2)*.4-K)*.08,ce+=(yt.clamp(M,-1,1)*.16-ce)*.08,c.Head&&(c.Head.b.rotation.y=c.Head.r0.y+K,c.Head.b.rotation.x=c.Head.r0.x-ce),d.updateMatrixWorld(!0),/[?&]noedge/.test(location.search)?t.render(n,s):S(),!a){let q={};for(let re in ve)ve[re]?.getWorldPosition(ge),ge.project(s),q[re]=(1-(ge.y*.5+.5))*100;return q}}}}async function bf(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=document.getElementById("makercv"),e=null;i&&!document.body.classList.contains("entered")&&(e=await mf(i,"stand"),document.getElementById("loader")?.classList.add("twin-ready"));let t=document.querySelector(".ophone"),n=null;if(t){let a=document.createElement("canvas");a.className="twin3d",a.setAttribute("aria-hidden","true"),t.prepend(a),n=await mf(a,"peek"),t.classList.add("has-twin")}let s=[...document.querySelectorAll(".mkarrows")],r=0;(function a(o){if(requestAnimationFrame(a),window.AKAI_LITE&&(r^=1))return;let c=document.body.classList.contains("entered");if(e&&!c){let l=e.frame(o);s.forEach(h=>{let u=l?.[h.dataset.slot];u!=null&&(h.style.top=(h.dataset.slot==="body"?u+6:h.dataset.slot==="feet"?u-2:u-4).toFixed(1)+"%")})}e&&c&&!e.gone&&(e.gone=!0,setTimeout(()=>{i.width=1},900)),n&&c&&scrollY<innerHeight*1.2&&n.frame(o)})(performance.now())}bf().catch(i=>console.error("hero twin",i));var Sf=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,_h=!!window.AKAI_LITE,dn=Sf||Ft||_h,Mh=!Sf&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|CriOS|Edg|OPR|Firefox/.test(navigator.userAgent),bh=dn||Mh?1:2,Io=dn||Mh?Vn:In,Co=devicePixelRatio||1,uh=Math.min(Co,dn?1:.95),It=dn?Math.min(Co,_h?1.25:1.5):Math.min(Co,1),dh=dn?Math.min(Co,_h?1.6:2):It,An=bh;window.__q=()=>({RS:+It.toFixed(2),Q:An,live:Object.keys(nn).length});var un=Ke.domElement;un.id="stage";un.setAttribute("aria-hidden","true");document.body.prepend(un);un.addEventListener("webglcontextlost",i=>i.preventDefault());un.addEventListener("webglcontextrestored",()=>location.reload());Ke.autoClear=!1;var So=new j("#ecebe5"),by=new j("#111113"),Et={op:{value:1},tex:{value:null},useTex:{value:1},fill:{value:new j},A:{value:new ct},B:{value:new ct},box:{value:new ct},tq:{value:0},px:{value:It},ink:{value:by},seed:{value:0},fl:{value:new ct},fr:{value:1},R:{value:new ct(-1,-1,1,1)}},Eh=new Me(new Bt(2,2),new mt({uniforms:Et,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"uniform vec4 R; void main(){ gl_Position = vec4(mix(R.xy, R.zw, position.xy * 0.5 + 0.5), 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tex; uniform float useTex, tq, px, seed, fr, op; uniform vec3 fill, ink; uniform vec4 A, B, box, fl;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
    float edge(vec2 p, vec2 a, vec2 b){ vec2 e = b - a; return -(e.x * (p.y - a.y) - e.y * (p.x - a.x)) / length(e); }
    void main(){
      vec2 p = gl_FragCoord.xy;
      float d = min(min(edge(p, A.xy, A.zw), edge(p, A.zw, B.xy)), min(edge(p, B.xy, B.zw), edge(p, B.zw, A.xy)));
      d += (vn(p / (20.0 * px) + tq * 7.31 + seed) - 0.5) * 4.0 * px + (vn(p / (90.0 * px) + seed * 2.0) - 0.5) * 7.0 * px;
      float w = 2.6 * px;
      if (d < -w) discard;
      vec3 col = useTex > 0.5 ? min(texture2D(tex, (p - box.xy) / box.zw).rgb, vec3(2.2)) : fill;
      if (fl.x > 0.01 && d > 0.0) { // manga focus lines (mode 0, ink) or speed lines (mode 1, white)
        vec2 q = p - fl.zw; float s = (atan(q.y, q.x) / 6.2832 + 0.5) * 150.0, id = floor(s), r = h21(vec2(id, floor(tq * 0.5) + seed));
        float spoke = step(fract(s), 0.08 + r * 0.32) * smoothstep(0.42 + r * 0.3, 1.05, length(q) / fr);
        col = mix(col, fl.y > 0.5 ? vec3(1.6) : ink, spoke * fl.x); }
      float line = 1.0 - smoothstep(w * 0.45, w, abs(d));
      gl_FragColor = vec4(mix(col, ink, d < 0.0 ? 1.0 : line), (d < 0.0 ? 1.0 - smoothstep(-w, -w * 0.4, d) * 0.0 : 1.0) * op);
      #include <colorspace_fragment>
    }`})),Ro={tex:{value:null},box:{value:new ct},A:Et.A,B:Et.B,tq:Et.tq,px:Et.px,seed:Et.seed,R:{value:new ct(-1,-1,1,1)}},Af=new Me(new Bt(2,2),new mt({uniforms:Ro,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"uniform vec4 R; void main(){ gl_Position = vec4(mix(R.xy, R.zw, position.xy * 0.5 + 0.5), 0.0, 1.0); }",fragmentShader:`uniform sampler2D tex; uniform float tq, px, seed; uniform vec4 A, B, box;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
    float edge(vec2 p, vec2 a, vec2 b){ vec2 e = b - a; return -(e.x * (p.y - a.y) - e.y * (p.x - a.x)) / length(e); }
    void main(){ vec2 p = gl_FragCoord.xy; vec2 uv = (p - box.xy) / box.zw; if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) discard;
      vec4 c = texture2D(tex, uv); if (c.a < 0.5) discard; float soft = smoothstep(0.0, 0.1, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
      float d = min(min(edge(p, A.xy, A.zw), edge(p, A.zw, B.xy)), min(edge(p, B.xy, B.zw), edge(p, B.zw, A.xy)));
      d += (vn(p / (20.0 * px) + tq * 7.31 + seed) - 0.5) * 4.0 * px + (vn(p / (90.0 * px) + seed * 2.0) - 0.5) * 7.0 * px;
      if (d > 1.3 * px) discard;
      if (soft < 0.02) discard; gl_FragColor = vec4(min(c.rgb, vec3(2.2)), soft); // fades out before the edge of what was rendered: no hard cut
      #include <colorspace_fragment>
    }`}));Object.assign(Eh.material,{stencilWrite:!0,stencilRef:1,stencilFunc:Na,stencilZPass:Ad});Object.assign(Af.material,{stencilWrite:!0,stencilRef:1,stencilFunc:Rd,stencilZPass:ti,stencilFail:ti});var Rf=new hn;Rf.add(Af);var xf=[],xy=(i,e,t)=>{let n=xf[i];return n||(n=xf[i]=new St(4,4,{type:Io,samples:0})),(n.width<e||n.height<t)&&n.setSize(Math.max(n.width,e),Math.max(n.height,t)),n},Cf=new hn;Cf.add(Eh);var Xr=new Mn(-1,1,1,-1,0,1);var vy=90,cs=new St(4,4,{type:Io,stencilBuffer:!0}),Pf=new ar(new Ce(4,4),Ft?.28:.34,.4,1.15),Po={tex:{value:cs.texture},t:{value:0},res:{value:new Ce}},yy=new Me(new Bt(2,2),new mt({uniforms:Po,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tex; uniform float t; uniform vec2 res; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec3 c = texture2D(tex, vUv).rgb;
      c = c / (1.0 + max(c - 1.0, 0.0) * 0.35);                      // soft shoulder so blown highlights stay coloured
      c += (h(vUv * res + t) - 0.5) * 0.028;                          // fine film grain
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`})),Lf=new hn;Lf.add(yy);var Be=(i=0,e=0,t=0)=>new R(i,e,t),Df=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,pi=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Rt(i,e={}){let t=i.basePos.clone().addScaledVector(i.fwd,e.push||0).addScaledVector(i.right,e.right||0).add(Be(0,e.up||0,0)),n=(e.look?e.look.clone():i.basePos.clone().addScaledVector(i.fwd,6)).add(Be(0,e.lookUp||0,0)).addScaledVector(i.right,e.lookRight||0);return{pos:t,look:n,fov:e.fov}}var Ao=(i,e,t,n={})=>({pos:i.clone().add(e.clone().sub(i).normalize().multiplyScalar(t)).add(Be(0,n.up||0,0)),look:i.clone().add(Be(0,n.lookUp||0,0)),fov:n.fov});function Oi(i,e,t,n={}){let s=i.basePos.clone().sub(e);return s.applyAxisAngle(Be(0,1,0),t).multiplyScalar(n.dist||1),s.y+=n.up||0,{pos:e.clone().add(s),look:e.clone().add(Be(0,n.lookUp||0,0)),fov:n.fov}}var If=(i,e,t)=>({pos:i.pos.clone().lerp(e.pos,t),look:i.look.clone().lerp(e.look,t),fov:i.fov&&e.fov?i.fov+(e.fov-i.fov)*t:i.fov||e.fov}),Dt=(i,e)=>{let t=i.length-1,n=Math.min(.9999,Math.max(0,e))*t,s=Math.floor(n);return If(i[s],i[s+1],Df(n-s))},_y=(i,e)=>{let t=i.length,n=Math.min(.9999,Math.max(0,e))*t,s=Math.floor(n),r=n-s;return s>=t-1?i[t-1]:If(i[s],i[s+1],Df(pi(.72,1,r)))},Uf={hero:(i,e)=>{let t=i.halos[0]?.position||i.bc,n=window.__introT0,s=n?Math.min(1,(performance.now()-n)/3500):0,r=1-Math.pow(1-s,3),a=Math.min(1,r*.4+e*.6),o=i.basePos.clone(),c=t.clone().lerp(i.bc,.35);return Dt([{pos:o,look:c,fov:44},{pos:o.clone().lerp(t,.22),look:t.clone().lerp(i.bc,.15),fov:36},{pos:o.clone().lerp(t,.4),look:t.clone(),fov:30}],a)},phoneHero:(i,e)=>{let t=i.screenPlane,n=t?t.getWorldPosition(Be()):Xe(i.root.getObjectByName("Phone")),s=window.__introT0,r=s?Math.min(1,Math.max(0,(performance.now()-s-900)/2600)):0,a=1-Math.pow(1-r,3),o=Math.min(1,a*.55+e*.5),c=t?Be(0,0,1).transformDirection(t.matrixWorld):Be(0,1,0);return c.y<0&&c.negate(),Dt([{pos:n.clone().addScaledVector(c,1.1).add(Be(.35,.25,.45)),look:n,fov:34},{pos:n.clone().addScaledVector(c,.62).add(Be(.1,.05,.12)),look:n,fov:30},{pos:n.clone().addScaledVector(c,.4),look:n,fov:28}],o)},problem3:(i,e)=>{let t=i.views.phone.target;return _y([Rt(i,{push:-.4,up:.1,fov:34}),Ao(t,i.basePos.clone().add(Be(0,.6,0)),.9,{fov:24})],e)},studioFace:(i,e)=>{let t=Uf.studio(i,Math.min(1,e/.722)),n=i.face||0;if(n<=0||!i.views?.twin)return t;let s=i.views.twin.target;if(!i.headY){let h=new Ge().setFromObject(i.twin?.userData.mannequin||i.twin||i.scene);i.headY=h.max.y-(h.max.y-h.min.y)*.2}let r=s.clone().setY(i.headY),a=t.pos.clone().sub(r).setY(0).normalize(),o=n*n*(3-2*n);i._mz=(i._mz||0)+(Math.max(0,(i.monoPose??-1)+1)/6-(i._mz||0))*.05;let c=(i.cam.aspect||1.4)<1,l={pos:r.clone().addScaledVector(a,(c?3.6:2.4)*(1-.38*i._mz)).add(Be(0,c?-.2:-.05,0)),look:r.clone().add(Be(0,c?-.6:-.38,0)),fov:34};return{pos:t.pos.clone().lerp(l.pos,o),look:t.look.clone().lerp(l.look,o),fov:t.fov+(l.fov-t.fov)*o}},studio:(i,e)=>{let t=i.views.twin.target;return Dt([Oi(i,t,-.22,{dist:.9,up:.25,lookUp:0,fov:34}),Oi(i,t,0,{dist:.78,up:.1,lookUp:.05,fov:32}),Oi(i,t,.24,{dist:.68,up:.12,lookUp:.2,fov:30})],e)},studioIn:(i,e)=>{let t=i.views?.twin?.target||i.bc,n=1-Math.pow(1-e,3);return Dt([Oi(i,t,.7,{dist:1.45,up:.9,lookUp:.45,fov:50}),Oi(i,t,-.22,{dist:.9,up:.25,lookUp:0,fov:34})],n)},hall:(i,e)=>Dt([Rt(i,{push:-1.5,fov:40}),Rt(i,{push:2.2,fov:40})],Math.min(1,e*1.1)),factory:(i,e)=>Dt([{pos:Be(-3,12.5,-10.5),look:Be(0,-.6,3),fov:50},{pos:Be(-5,6.2,-6.5),look:Be(.4,.3,1.8),fov:40},{pos:Be(-3.4,2.6,-3.6),look:Be(.2,.8,1.1),fov:38}],e),plaza:(i,e)=>{if(i.gen=pi(0,.25,e),!i._pit)return Rt(i);let t=i._hero.clone().add(i._seat).multiplyScalar(.5).lerp(i._pit,.45),n=i.basePos.clone().sub(t).setY(0).normalize(),s=Be(n.z,0,-n.x),r={pos:t.clone().addScaledVector(n,6.4).addScaledVector(s,-.8).add(Be(0,4.2,0)),look:t.clone().add(Be(0,.3,0)),fov:46},a={pos:t.clone().addScaledVector(n,5).addScaledVector(s,.5).add(Be(0,3.4,0)),look:t.clone().add(Be(0,.2,0)),fov:44};return Dt([r,a],e)},table:(i,e)=>Oi(i,i.bc.clone().add(Be(0,.25,0)),-.35+e*.7,{dist:.78,up:-.1,lookUp:.05,fov:32}),rain:(i,e)=>Dt([Rt(i,{push:-1,fov:30}),Rt(i,{push:2.4,up:-.25,lookUp:.2,fov:28})],e),ikea:(i,e)=>{let t=i.n["Floor seated man"]?.[0],n=i.n["Floor seated woman"]?.[0];if(!t)return Dt([Rt(i,{push:-.8,up:.5,right:-.6,fov:36}),Rt(i,{push:.5,up:.2,right:.5,fov:34})],e);let s=Xe(t).lerp(n?Xe(n):Xe(t),.5);return Oi(i,s,-.45+e*.9,{dist:1.5-e*.3,up:.9-e*.3,lookUp:.5,fov:38})},meteor:(i,e)=>{let t=i.n["Man carrying partner"]?.[0];if(!t)return Dt([Rt(i,{push:-1.6,up:.7,lookUp:1.3,fov:44}),Rt(i,{push:1.2,up:.15,lookUp:.7,fov:40})],e);let n=Xe(t.userData.mannequin||t),s=i.basePos.clone().sub(n).setY(0).normalize(),r=Be(-s.z,0,s.x),a=Math.min(1,Math.max(0,((i.cam.aspect||1.4)-1.45)/.75));return Dt([{pos:n.clone().addScaledVector(s,5.2+a*1.2).addScaledVector(r,1.1).add(Be(0,.7+a*.25,0)),look:n.clone().add(Be(0,1.35-a*.7,0)),fov:46},{pos:n.clone().addScaledVector(s,4.3+a*1.1).addScaledVector(r,-.9).add(Be(0,.6+a*.2,0)),look:n.clone().add(Be(0,1-a*.45,0)),fov:42}],e)},meteorClose:(i,e)=>{let t=i.n["Man carrying partner"]?.[0],n=t?Xe(t).add(Be(0,.3,0)):i.bc;return Dt([Ao(n,i.basePos,3.2,{up:.4,fov:30}),Ao(n,i.basePos,2.4,{up:.2,fov:28})],e)},barDoor:(i,e)=>{let t=i.n["Man at entrance"]?.[0],n=t?Xe(t).add(Be(0,.55,0)):i.bc;return Ao(n,i.basePos,1.6,{up:.05,fov:26})},nursery:(i,e)=>Dt([Rt(i,{push:-.6,up:1.1,lookUp:-.75,fov:32}),Rt(i,{push:.6,up:1.2,lookUp:-.85,fov:30})],e),kitchen:(i,e)=>{let t=i.n["Older man"]?.[0]?Xe(i.n["Older man"][0].parent):i.bc;return Oi(i,t,-.6+e*1.2,{dist:1.45,up:.2,lookUp:.1,fov:34})},park:(i,e)=>Dt([Rt(i,{push:1,fov:28}),Rt(i,{push:-1.6,up:.7,fov:30})],e),roof:(i,e)=>{let t=i.n["Man on parapet"]?.[0],n=i.n["Woman on parapet"]?.[0];if(!t)return Dt([Rt(i,{push:1.5,up:1,fov:32}),Rt(i,{push:-1.2,up:-.3,fov:32})],e);let s=Xe(t).lerp(n?Xe(n):Xe(t),.5),r=i.basePos.clone().sub(s).setY(0).normalize();return Dt([{pos:s.clone().addScaledVector(r,5.2).add(Be(0,1.2,0)),look:s.clone().add(Be(0,.45,0)),fov:34},{pos:s.clone().addScaledVector(r,3.6).add(Be(0,.55,0)),look:s.clone().add(Be(0,.4,0)),fov:32}],e)},bar:(i,e)=>(i.walk=i.sit=i.focus=0,Dt([Rt(i,{push:-1,right:.4,fov:30}),Rt(i,{push:1,right:-.2,lookUp:.2,fov:28})],e)),dive:(i,e)=>{let t=Math.min(1,e/.32),n=i.screenPlane,s=n?n.getWorldPosition(Be()):Xe(i.root.getObjectByName("Inset screen")||i.root),r=t*t*(3-2*t),a=n?Be(0,0,1).transformDirection(n.matrixWorld):Be(0,1,0);a.y<0&&a.negate();let o=Dt([{pos:s.clone().addScaledVector(a,1.2).add(Be(.3,.2,.4)),look:s,fov:32},{pos:s.clone().addScaledVector(a,.75),look:s,fov:31},{pos:s.clone().addScaledVector(a,.5),look:s,fov:29}],r);return n&&(o.up=Be(0,1,0).transformDirection(n.matrixWorld)),o},tunnel:(i,e)=>{let t=-e*160-i.t*2,n=1-pi(0,.28,e);return{pos:Be(Math.sin(i.t*.7)*.25,Math.cos(i.t*.5)*.18,t),look:Be(Math.sin(i.t*.4)*.6,0,t-10),fov:74-e*10+n*n*46}},video:(i,e)=>(i.kk=e,i.focus=pi(.8,.95,e)*.6,{pos:Be(0,0,0),look:Be(0,0,-1),fov:50}),invite:(i,e)=>{let t=i.root.getObjectByName("Inset screen"),n=t?Xe(t):i.bc;return Dt([{pos:n.clone().add(Be(.35,.5,.3)),look:n.clone(),fov:34},{pos:n.clone().add(Be(.15,.38,.12)),look:n.clone(),fov:30}],e)},leave:(i,e)=>{let t=i.root.getObjectByName("Apartment door"),n=t?Xe(t):i.bc;return Dt([Rt(i,{push:-.3,fov:34}),{pos:i.basePos.clone().lerp(n,.45).add(Be(0,.1,0)),look:n.clone().add(Be(0,.2,0)),fov:30}],e)},finale:(i,e)=>{let t=i.fin;if(!t)return Rt(i);i.walk=pi(.12,.6,e),i.sit=pi(.6,.7,e),i.focus=pi(.82,.95,e)*.85;let n=t.man.position,s=t.seat.clone().sub(t.door).setY(0).normalize(),r=t.head.clone().sub(t.seat).setY(0).normalize(),a=Be(-r.z,0,r.x),o=Rt(i,{push:-.6,fov:32}),c={pos:n.clone().addScaledVector(s,-1.3).add(Be(0,1.6,0)),look:n.clone().addScaledVector(s,2).add(Be(0,1.1,0)),fov:34},l={pos:t.seat.clone().addScaledVector(r,-.75).addScaledVector(a,.3).add(Be(0,1.45,0)),look:t.head.clone(),fov:30},h={pos:t.seat.clone().addScaledVector(r,.15).add(Be(0,t.head.y-t.seat.y-.02,0)),look:t.head.clone(),fov:18};return Dt([o,c,l,h],e)},inside:(i,e)=>{if(i.gen=pi(0,.5,e),!i._pb){let c=new Ge;(i.n["Seated copy"]||[]).forEach(l=>c.expandByPoint(Xe(l))),c.isEmpty()&&c.copy(i.box),i._pb=c}let t=i._pb,n=t.max.x-t.min.x,s=t.max.z-t.min.z,r=t.min.y+1.6-e*.5,a=Be(t.min.x-n*.05+n*.9*e,r,t.max.z+s*.15-s*.7*e),o=Be(t.min.x+n*.5+n*.5*e,t.min.y+.7,t.min.z-s*.1);return{pos:a,look:o,fov:58-e*8}}},vf=[...document.querySelectorAll(".pin")],My=i=>{let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>((e=Math.imul(e^e>>>15,2246822507)^Math.imul(e^e>>>13,3266489909))>>>0)/4294967296},On=[...document.querySelectorAll(".pnl")].map((i,e)=>{let t=My("p"+e+(i.dataset.scene||"")),n=+(i.dataset.jag??(Ft?.03:.055)),s=i.dataset.tf?i.parentElement.closest(".pnl"):null,r=s?(parseFloat(s.style.getPropertyValue("--rot"))||0)+(t()-.5)*2:i.dataset.rot!=null?+i.dataset.rot:(t()-.5)*(Ft?3:6);i.style.setProperty("--rot",r+"deg");let a=Array.from({length:8},()=>(t()-.5)*2*n),o={el:i,i:e,btn:i.matches(".btn, .oauth, .store, .rsvp button"),tf:!!i.dataset.tf,rot:r*Math.PI/180,seed:t()*50,ids:(i.dataset.scene||"").split(",").filter(Boolean),cams:(i.dataset.cam||"").split(","),splits:(i.dataset.split||"").split(",").filter(Boolean).map(Number),off:a,pin:i.closest(".pin"),fill:i.dataset.fill?new j(i.dataset.fill):null,ptr:null};return i.addEventListener("pointermove",c=>{let l=o.r||i.getBoundingClientRect(),h=(c.clientX-l.left)/l.width*2-1,u=-((c.clientY-l.top)/l.height*2-1);o.ptr={x:h,y:u,vx:o.ptr?h-o.ptr.x:0,vy:o.ptr?u-o.ptr.y:0,down:!!o.ptr?.down}}),i.dataset.ptr==="page"?addEventListener("pointermove",c=>{let l=o.r||i.getBoundingClientRect();if(l.bottom<0||l.top>innerHeight)return;let h=(c.clientX-l.left)/l.width*2-1,u=-((c.clientY-l.top)/l.height*2-1);o.ptr={x:h,y:u,vx:o.ptr?h-o.ptr.x:0,vy:o.ptr?u-o.ptr.y:0,page:!0}},{passive:!0}):i.addEventListener("pointerleave",()=>o.ptr=null),i.addEventListener("pointerdown",c=>{let l=i.getBoundingClientRect(),h=(c.clientX-l.left)/l.width*2-1,u=-((c.clientY-l.top)/l.height*2-1);o.ptr={x:h,y:u,vx:0,vy:0,down:!0}}),addEventListener("pointerup",()=>{o.ptr&&(o.ptr.down=!1)}),i.addEventListener("click",()=>{nn[o.cur]?.onClick?.(o.ptr||{x:0,y:0,vx:0,vy:0})}),o}),os=new Mt(72,1,.05,400),xh=new St(4,4,{samples:0}),Nf={map:{value:xh.texture},op:{value:1}},Ff=new hn;Ff.add(new Me(new Bt(2,2),new mt({uniforms:Nf,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; uniform float op; varying vec2 u; void main(){ gl_FragColor = vec4(texture2D(map, u).rgb, op); }"})));function Ey(){let i=new hn;i.background=new j("#05060d");let e={t:{value:0}},t=new Me(new ln(4,3,400),new mt({side:Nt,uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying float vD; void main(){ vP = position; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float t; varying vec3 vP; varying vec3 vN; varying float vD;
      void main(){
        vec2 q = abs(vN.x) > .5 ? vP.yz : abs(vN.y) > .5 ? vP.xz : vP.xy;
        vec2 g = abs(fract(q * vec2(1.0, 0.5)) - 0.5);
        float line = step(0.465, max(g.x, g.y));
        float ring = smoothstep(0.92, 1.0, fract((vP.z + t * 9.0) / 14.0));
        vec3 base = vec3(0.02, 0.025, 0.06), cyan = vec3(0.3, 1.25, 2.0), red = vec3(1.9, 0.35, 0.25);
        vec3 c = base + line * mix(cyan, red, ring * step(0.5, fract(vP.z / 28.0))) * (0.55 + ring * 0.9);
        c *= exp(-vD * 0.022);
        gl_FragColor = vec4(c, 1.0);
      }`}));t.position.z=-190,i.add(t);let n=Array.from({length:80},(v,x)=>new R(Math.sin(x*.45)*.55,-.55+Math.cos(x*.31)*.3,-x*5)),s=new Me(new Ur(new Xs(n),600,.022,6),new dt({color:new j(3.2,.35,.28),toneMapped:!1})),r=document.createElement("canvas");r.width=1024,r.height=512;let a=r.getContext("2d"),o=["Mia","Jess","Leo","Sam","Nora","Kai","Ava","Ren","Iris","Theo","Yuki","Omar","Lena","Max","Ines","Hana"];for(let v=0;v<16;v++){let x=v%4*256,_=Math.floor(v/4)*128;a.fillStyle="#fbfaf7",a.fillRect(x+6,_+6,244,116),a.strokeStyle="#111113",a.lineWidth=4,a.strokeRect(x+8,_+8,240,112),a.fillStyle="#0b8fc4",a.beginPath(),a.arc(x+40,_+46,18,0,7),a.fill(),a.fillStyle="#fff",a.font="600 20px Geist, sans-serif",a.textAlign="center",a.fillText(o[v][0],x+40,_+53),a.textAlign="left",a.fillStyle="#111113",a.font="600 26px Geist, sans-serif",a.fillText(o[v]+", "+(23+v*7%12),x+70,_+54),a.font="500 22px Geist, sans-serif",a.fillStyle=v%5?"#6f6e6a":"#0b8fc4",a.fillText((v%5?40+v*13%45:94)+"% \xB7 first date",x+24,_+98)}let c=new jt(r);c.colorSpace=Ye;let l=140,h=new Un(new Bt(1.1,.55),new dt({map:c,toneMapped:!1,side:qt}),l),u=new Float32Array(l*2),d=new Ve,f=new We,m=new Ht;for(let v=0;v<l;v++){let x=v%4,_=-6-v*2.7,E=Math.sin(v*12.9)*.5+.5,w=x===0?[-1.9,-1+E*2,_]:x===1?[1.9,-1+E*2,_]:x===2?[-1.4+E*2.8,1.4,_]:[-1.4+E*2.8,-1.4,_];m.set(x===2?Math.PI/2:x===3?-Math.PI/2:0,x===0?Math.PI/2:x===1?-Math.PI/2:0,(E-.5)*.3),f.setFromEuler(m),d.compose(new R(...w),f,new R(1,1,1)),h.setMatrixAt(v,d),u[v*2]=v%4/4,u[v*2+1]=Math.floor(v*7%16/4)/4}h.geometry.setAttribute("uvo",new ri(u,2)),h.material.onBeforeCompile=v=>{v.vertexShader=`attribute vec2 uvo;
`+v.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = uv * 0.25 + vec2(uvo.x, 0.75 - uvo.y);`)};let b=new Mt(70,1,.05,400),g={id:"tunnel",scene:i,cam:b,t:0,fx:[],halos:[],n:{},basePos:new R,baseFov:70,fwd:new R(0,0,-1),right:new R(1,0,0),update:v=>{e.t.value=v}},p=new Me(new Bt(40,40),new dt({color:"#0d1433",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return p.position.z=-.3,p.renderOrder=999,p.frustumCulled=!1,b.add(p),i.add(b),g.flash=0,g.fx.push(()=>{let v=g.flash||0;p.visible=v>.01,p.material.opacity=Math.min(1,v),g.flash=Math.max(0,v-(g.dt||.016)*1.1)}),g}On.sort((i,e)=>(+i.el.dataset.z||0)-(+e.el.dataset.z||0));On.forEach(i=>{i.dive=!i.tf&&!!i.el.closest(".portal")&&i.ids.includes("14");let e=[i.el.closest(".flowcard"),i.el.closest(".invite"),i.el.closest(".late"),i.el.closest(".endtxt > *, .ftxt > *"),i.tf&&i.el.closest(".portal")?i.el:null].filter(Boolean);i.fade=e.length?e:null});function Of(i,e){let t=document.createElement("video"),n=t.canPlayType('video/mp4; codecs="avc1.640028"')?i+".mp4":i+".webm";t.muted=!0,t.playsInline=!0,t.setAttribute("playsinline",""),t.loop=!e,t.preload="auto",fetch(n).then(m=>m.ok?m.blob():Promise.reject(m.status)).then(m=>{t.src=URL.createObjectURL(m),t.load()}).catch(()=>{t.src=n,t.load()});let s=new Ya(t);s.colorSpace=Ye,t.addEventListener("seeked",()=>s.needsUpdate=!0);let r=new hn,a=new Mt(50,1,.01,10),o=new hi().load(i+".poster.webp");o.colorSpace=Ye;let c=new Me(new Bt(1,1),new dt({map:o,toneMapped:!1}));c.position.z=-1,r.add(c);let l=()=>{c.material.map!==s&&(c.material.map=s,c.material.needsUpdate=!0,o.dispose())};t.addEventListener("playing",l),t.addEventListener("seeked",l);let h=0,u=0,d=0,f={id:"clip",scene:r,cam:a,t:0,fx:[],halos:[],n:{},basePos:new R,baseFov:50,fwd:new R(0,0,-1),right:new R(1,0,0),video:t,update:()=>{let m=2*Math.tan(yt.degToRad(a.fov)/2),b=m*a.aspect,g=t.videoWidth?t.videoWidth/t.videoHeight:16/9;c.scale.set(b,m,1);let p=c.material.map;if(a.aspect>g?p.repeat.set(1,g/a.aspect):p.repeat.set(a.aspect/g,1),p.offset.set((1-p.repeat.x)/2,(1-p.repeat.y)/2),e){if(h=performance.now(),t.duration&&!t.seeking){let v=(f.kk||0)*t.duration,x=t.duration-.05;(v>t.currentTime+.6||v<t.currentTime-1.5)&&(t.currentTime=Math.min(x,v)),t.currentTime>=x?t.paused||t.pause():t.paused&&t.readyState>=2&&t.play().catch(()=>{})}}else h=performance.now(),t.paused&&t.readyState>=2&&t.play().catch(()=>{})}};return setInterval(()=>{!t.paused&&performance.now()-h>600&&t.pause()},500),f}var vh=!1;fetch("finale/finale3v.mp4",{method:"HEAD"}).then(i=>{vh=i.ok&&!/html/.test(i.headers.get("content-type")||""),document.body.classList.toggle("hasv",vh)}).catch(()=>{});var wy=()=>Of(vh&&innerWidth<innerHeight?"finale/finale3v":"finale/finale3",!0),Hf=6e3,yh=new Float32Array(Hf*6*2),Yr=new at;Yr.setAttribute("position",new it(yh,2));var Bf={c:{value:new j("#0b8fc4")}},kf=new Me(Yr,new mt({uniforms:Bf,depthTest:!1,depthWrite:!1,side:qt,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.0);
 #include <colorspace_fragment>
 }`}));kf.frustumCulled=!1;Yr.boundingSphere=new cn(new R,1e6);var zf=new hn;zf.add(kf);var Ty=new j("#0b8fc4"),Sy=new j("#f3c3a5");function Ay(){let i=window.AKAI,e=i?.thread;if(!e)return;let t=innerWidth,n=innerHeight,s=scrollY,r=Math.floor((i.threadF??0)*(e.n-1)),a=e.P,o=Ft?1.8:2.4,c=as.value,l=0,h=d=>d/t*2-1,u=d=>1-(d-s)/n*2;for(let d=0;d<r&&l<Hf*6-6;d++){let f=a[d*2],m=a[d*2+1],b=a[d*2+2],g=a[d*2+3];if(m<s-40&&g<s-40||m>s+n+40&&g>s+n+40)continue;let p=b-f,v=g-m,x=Math.hypot(p,v)||1,_=Math.sin(d*.9+c*1.7)*.35,E=-v/x*(o+_),w=p/x*(o+_),T=[[f+E,m+w],[f-E,m-w],[b+E,g+w],[b+E,g+w],[f-E,m-w],[b-E,g-w]];for(let[A,y]of T)yh[l*2]=h(A),yh[l*2+1]=u(y),l++}l&&(Yr.setDrawRange(0,l),Yr.attributes.position.needsUpdate=!0,Bf.c.value.copy(Ty).lerp(Sy,Math.min(1,Math.max(0,((i.zone??0)-.3)*2))),Ke.render(zf,Xr))}var nn={},jr={},yf=Promise.resolve(),Ry=()=>new Promise(i=>(window.requestIdleCallback||setTimeout)(i,{timeout:120})),Cy=new St(64,40,{samples:0,type:Io}),Py=i=>{try{if(i.video)return;i.update?.(0,0,0,null),i.fx?.forEach(t=>t(0));let e=Ke.getRenderTarget();Ke.setRenderTarget(Cy),Ke.render(i.scene,i.cam),i.cam.layers.enable(1),Ke.render(i.scene,i.cam),i.cam.layers.set(0),Ke.setRenderTarget(e)}catch{}},ls=i=>window.__mnoNo3d?Promise.resolve():i&&(jr[i]||(jr[i]=(i.startsWith("clip:")||i==="video"||i==="tunnel"?Promise.resolve():yf=yf.then(Ry)).then(()=>(i==="tunnel"?Promise.resolve(Ey()):i==="video"?Promise.resolve(wy()):i.startsWith("clip:")?Promise.resolve(Of("clips/"+i.slice(5),!!document.querySelector(`.finale [data-scene*="${i}"]`))):hf(i)).then(async e=>{try{await Ke.compileAsync?.(e.scene,e.cam)}catch{}return e.used=performance.now(),Py(e),window.__built=performance.now(),nn[i]=e}).catch(e=>console.error("scene",i,e))))),fh=window.__akaiPrep={p:0};{let i=[...new Set(On.flatMap(o=>o.ids))],e=["tunnel",...i.filter(o=>o!=="video"&&!o.startsWith("clip:"))],t=dn?[]:i.filter(o=>o==="video"||o.startsWith("clip:")),n=e.length+t.length,s=0,r=()=>{fh.p=Math.min(1,++s/n)},a=o=>new Promise(c=>{let l=o?.video;if(!l||l.readyState>=3)return c();let h=()=>{clearTimeout(u),c()},u=setTimeout(h,6e3);l.addEventListener("canplaythrough",h,{once:!0}),l.addEventListener("error",h,{once:!0})});(async()=>{for(let o of e)await ls(o),r();for(let o of t)await a(await ls(o)),r();fh.p=1})().catch(()=>{fh.p=1})}var Vf=0;addEventListener("scroll",()=>{Vf=performance.now()},{passive:!0});var Ly=()=>new Promise(i=>{let e=()=>performance.now()-Vf>600?i():setTimeout(e,250);e()});dn||addEventListener("akai:enter",()=>setTimeout(async()=>{for(let i of On)for(let e of i.ids)e.startsWith("clip:")||e==="video"||nn[e]||jr[e]||(await Ly(),await ls(e),await new Promise(t=>setTimeout(t,350)))},3e3),{once:!0});dn||addEventListener("akai:enter",()=>setTimeout(()=>["clip:invite","clip:shirt","video"].forEach(ls),9e3),{once:!0});var _f=scrollY,Lo=0;addEventListener("scroll",()=>{Lo=Math.abs(scrollY-_f),_f=scrollY},{passive:!0});var Do=new Set,Dy=new IntersectionObserver(i=>i.forEach(e=>{let t=On.find(n=>n.el===e.target);if(!e.isIntersecting){Do.delete(t);return}Do.add(t),(!dn||Lo<60)&&t.ids.forEach(ls)}),{rootMargin:dn?"70% 0px":"120% 0px"});dn&&setInterval(()=>{Lo*=.3,Lo<60&&Do.forEach(i=>i.ids.forEach(ls))},250);var Iy=dn?4:Mh?8:99;window.__akaiLive=()=>Object.keys(nn);window.__akaiVid=()=>Object.entries(nn).filter(([,i])=>i.video).map(([i,e])=>i+" t="+e.video.currentTime.toFixed(2)+(e.video.paused?" paused":" playing")+" rs="+e.video.readyState);var Uy=i=>{let e=nn[i];if(e){if(delete nn[i],delete jr[i],e.video)try{e.video.pause();let t=e.video.src;e.video.removeAttribute("src"),e.video.load(),t.startsWith("blob:")&&URL.revokeObjectURL(t)}catch{}e.scene?.traverse(t=>{t.geometry?.dispose(),[].concat(t.material||[]).forEach(n=>{for(let s in n)n[s]?.isTexture&&n[s].dispose();n.dispose()}),t.isLight&&t.shadow?.map&&(t.shadow.map.dispose(),t.shadow.map=null)}),e.scene?.background?.isTexture&&e.scene.background.dispose()}};setInterval(()=>{let i=performance.now();if(On.forEach(n=>{n.rt&&i-(n.seen||0)>3e3&&(n.rt.dispose(),n.rt=null)}),!dn)return;let e=Object.keys(nn).filter(n=>!On.some(s=>Do.has(s)&&s.ids.includes(n))).sort((n,s)=>(nn[n].used||0)-(nn[s].used||0)),t=Object.keys(nn).length;for(let n=0;n<e.length&&t-n>Iy;n++)i-(nn[e[n]].used||0)>2500&&Uy(e[n])},1e3);On.forEach(i=>Dy.observe(i.el));function wh(){let i=Math.round(innerWidth*It),e=Math.round(innerHeight*It);Ke.setPixelRatio(1),Ke.setSize(i,e,!1),un.style.width="100%",un.style.height="100%",cs.setSize(i,e),Pf.setSize(Math.round(i/3),Math.round(e/3)),Po.res.value.set(i,e),Et.px.value=It}wh();addEventListener("resize",wh);var Ny=new R(0,1,0);function Fy(i,e,t){let n=i.cam;n.aspect=t;let s=e.fov||i.baseFov;t>1.5?s=yt.radToDeg(2*Math.atan(Math.tan(yt.degToRad(s)/2)*1.5/t)):t<.9&&(s=Math.min(75,yt.radToDeg(2*Math.atan(Math.tan(yt.degToRad(s)/2)*.9/t)))),n.fov=s,n.position.copy(e.pos),n.up.copy(e.up||Ny),n.lookAt(e.look),i.shake>0&&(n.position.x+=(Math.random()-.5)*i.shake*.3,n.position.y+=(Math.random()-.5)*i.shake*.25,i.shake*=.9),n.updateProjectionMatrix()}var Mf=scrollY,qr=0,Ef=performance.now(),ph=0,mh=new R;window.ONCE={core:null,panels:On,scenes:nn};var wf=0,Tf=0,gh=0;function Gf(i){window.__adapt?.pend&&(window.__adapt.pend=0,wh()),requestAnimationFrame(Gf);let e=Math.min(.05,(i-Ef)/1e3);Ef=i,qr+=(scrollY-Mf-qr)*.2,Mf=scrollY,ph+=e,ph>1/8&&(ph=0,as.value=(as.value+1)%64);let t=innerHeight,n=innerWidth,s=un.height;window.__panelsDrive=!0;let r=vf.map(l=>l.getBoundingClientRect());for(let l of On)if(l.r=l.el.getBoundingClientRect(),l.fade&&l.r.bottom>-80&&l.r.top<t+80){let h=1;for(let u of l.fade)h*=+getComputedStyle(u).opacity;l.op=h}window.__uiFrame?.(),vf.forEach((l,h)=>{let u=r[h];if(l.__kx=-u.top/Math.max(1,u.height-t),u.bottom<-t||u.top>t*2)return;let d=Math.min(1,Math.max(0,l.__kx)),f=d.toFixed(3);l.__ks!==f&&(l.__ks=f,l.style.setProperty("--k",f),l.dataset.k=d)});let a=window.AKAI?.bg;a&&So.setRGB(a[0],a[1],a[2],Ye),Ke.setRenderTarget(cs),Ke.setScissorTest(!1),Ke.setClearColor(So,1),Ke.clear();{let l=window.AKAI?.tun||0;if(l>.01){let h=nn.tunnel;if(!h)ls("tunnel");else{let u=-scrollY*.018-h.t*2.4;h.t+=e,h.used=performance.now(),os.aspect=un.width/s,os.fov=72,os.position.set(Math.sin(h.t*.7)*.25,Math.cos(h.t*.5)*.18,u),os.lookAt(Math.sin(h.t*.4)*.6,0,u-10),os.updateProjectionMatrix(),h.update?.(h.t),l>.985?Ke.render(h.scene,os):(xh.setSize(un.width,s),Ke.setRenderTarget(xh),Ke.render(h.scene,os),Ke.setRenderTarget(cs),Nf.op.value=l,Ke.render(Ff,Xr))}}}Ay(),Et.tq.value=as.value;let o=new Set,c=0;wf++,Tf=gh,gh=0;for(let l of On){let h=l.r;if(h.bottom<-80||h.top>t+80||h.width<4)continue;if(Et.op.value=1,l.dive){let B=Math.min(1,Math.max(0,(.34-(l.pin?.__kx??0))*12));if(B<.01)continue;Et.op.value=B}if(l.fade){let B=l.op??1;if(B<.01)continue;Et.op.value=B}if(c>=vy)break;let u=l.pin?Math.max(-.25,Math.min(1.35,l.pin.__kx??+l.pin.dataset.k)):Math.min(1,Math.max(0,(t-h.top)/(t+h.height))),d=Math.min(h.width,h.height),f=l.off,m=(h.left+h.right)/2,b=(h.top+h.bottom)/2,g=l.btn?Math.asin(Math.min(1,9/Math.max(9,h.width))):9,p=Math.max(-g,Math.min(g,l.rot)),v=Math.cos(p),x=Math.sin(p),_=(B,$)=>{let X=B-m,fe=$-b;return[(m+X*v-fe*x)*It,s-(b+X*x+fe*v)*It]},E=_(h.left+f[0]*d,h.top+f[1]*d),w=_(h.right+f[2]*d,h.top+f[3]*d),T=_(h.right+f[4]*d,h.bottom+f[5]*d),A=_(h.left+f[6]*d,h.bottom+f[7]*d),y=[E[0],w[0],T[0],A[0]],M=[E[1],w[1],T[1],A[1]],D=Math.floor(Math.min(...y))-4,N=Math.floor(Math.min(...M))-4,O=Math.ceil(Math.max(...y))+4-D,L=Math.ceil(Math.max(...M))+4-N;Et.A.value.set(E[0],E[1],w[0],w[1]),Et.B.value.set(T[0],T[1],A[0],A[1]),Et.box.value.set(D,N,O,L),Et.seed.value=l.seed;let F=8*It,k=un.width;Et.R.value.set((D-F)/k*2-1,(N-F)/s*2-1,(D+O+F)/k*2-1,(N+L+F)/s*2-1),l.el.dataset.fill!==l.fillStr&&(l.fillStr=l.el.dataset.fill,l.fill=l.fillStr?new j(l.fillStr):null);let Y=!1,W=null;if(Et.fl.value.set(0,0,0,0),l.ids.length){let B=l.splits.filter(fe=>u>=fe).length,$=l.ids[B],X=nn[$];if(X){l.cur&&l.cur!==$&&(X.flash=$==="tunnel"?1:.45),l.cur=$;let fe=B?l.splits[B-1]:0,z=l.splits[B]??1,K=(u-fe)/(z-fe),ce=Uf[l.cams[B]]||((U,Te)=>Rt(U));if(X.dt=e,Fy(X,ce(X,K),O/L),l.el.dataset.reveal){let[U,Te]=l.el.dataset.reveal.split(",").map(Number);X.reveal=pi(U,Te,u)}o.has($)||(o.add($),X.panel=l.el,rf||(X.t+=e),X.update?.(X.t,K,qr,l.ptr),X.fx.forEach(U=>U(X.t)),l.ptr&&(l.ptr.vx*=.82,l.ptr.vy*=.82)),X.rewinding!==l.rew&&(l.rew=X.rewinding,l.el.classList.toggle("rewind",!!X.rewinding)),X.sun&&(X.sun.shadow.autoUpdate=!1,(X.sf=(X.sf||0)+1)%(An>1?4:8)===1&&(X.sun.shadow.needsUpdate=!0));let le=dn?1:An>1?.85:.7,Q=Math.max(8,Math.round(O*le)),ge=Math.max(8,Math.round(L*le));l.seen=performance.now(),X.used=l.seen;let ve=l.rt;if(!ve){ve=l.rt=new St(4,4,{samples:0,type:Io});let U=Math.round(l.el.offsetWidth*1.08*It*le),Te=Math.round(l.el.offsetHeight*1.08*It*le);ve.setSize(Math.max(Q,U),Math.max(ge,Te))}(ve.width<Q||ve.height<ge)&&(ve.setSize(Math.max(ve.width,Q),Math.max(ve.height,ge)),l.fresh=0);let Ee=Tf>2&&l.fresh&&(wf+l.seed*7|0)%2===1&&Math.abs(qr)<30;Ee||(ve.viewport.set(0,0,Q,ge),ve.scissorTest=!1,Ke.setRenderTarget(ve),Ke.setViewport(0,0,Q,ge),Ke.setScissorTest(!1),Ke.clear(),Ke.render(X.scene,X.cam),l.fresh=1),Et.tex.value=ve.texture,Et.useTex.value=1,Et.box.value.set(D,N,ve.width/le,ve.height/le),Y=!0,gh++;let J=Math.max(X.focus||0,Math.min(1,X.shake||0),Math.min(.55,Math.max(0,Math.abs(qr)-18)/40));J>.01&&(Et.fl.value.set(J,X.focus>.01?0:1,D+O/2,N+L/2),Et.fr.value=Math.hypot(O,L)/2),X.pop&&(An>1||X.popAlways)&&(W={S:X,bw:O,bh:L,bx:D,by:N,fresh:!Ee}),$==="03"&&X.views?.twin&&(mh.copy(X.views.twin.target).project(X.cam),window.ONCE.core={x:(D+(mh.x*.5+.5)*O)/It,y:(s-(N+(mh.y*.5+.5)*L))/It})}}if(Y||(Et.useTex.value=0,Et.fill.value.copy(l.fill||So)),Eh.material.stencilRef=W?2:1,Ke.setRenderTarget(cs),Ke.render(Cf,Xr),W){let{S:B,bw:$,bh:X,bx:fe,by:z}=W,K=Math.round(Math.min($,X)*(B.popM??.22)),ce=$+2*K,le=X+2*K,Q=xy(c,ce,le),ge=B.cam;ge.setViewOffset($,X,-K,-K,ce,le),ge.layers.set(1);let ve=B.scene.background;B.scene.background=null,(W.fresh||Q.__w!==ce||Q.__h!==le)&&(Q.__w=ce,Q.__h=le,Q.viewport.set(0,0,ce,le),Ke.setRenderTarget(Q),Ke.setClearColor(0,0),Ke.clear(),Ke.render(B.scene,ge)),ge.clearViewOffset(),ge.layers.set(0),B.scene.background=ve,Ke.setClearColor(So,1),Ro.tex.value=Q.texture,Ro.box.value.set(fe-K,z-K,Q.width,Q.height),Ro.R.value.set((fe-K)/un.width*2-1,(z-K)/s*2-1,(fe+$+K)/un.width*2-1,(z+X+K)/s*2-1),Ke.setRenderTarget(cs),Ke.render(Rf,Xr)}c++}An>1&&Pf.render(Ke,null,cs,e,!1);{let l=window.__adapt||(window.__adapt={n:0,sum:0,good:0});if(i-(window.__built||-1e9)<2500?(l.n=0,l.sum=0):(l.sum+=e,l.n++),l.n>=60){let h=l.sum/l.n;if(l.n=0,l.sum=0,h>1/45&&(It>uh||An>0)){let u=performance.now();u-(l.up||-1e9)<3e4&&(l.noUp=1),l.hold=u+3e4,An>1?An=1:It>uh?(It=Math.max(uh,It-.15),l.pend=1):An=0,l.good=0}else h<1/57&&++l.good>5&&!l.noUp&&performance.now()>(l.hold||0)&&(It<dh||An<bh)&&(l.good=0,l.up=performance.now(),It<dh?(It=Math.min(dh,It+.1),l.pend=1):An=Math.min(bh,An+1))}}Po.t.value=(Po.t.value+1)%1e3,Ke.setRenderTarget(null),Ke.setViewport(0,0,un.width,s),Ke.render(Lf,Xr),document.body.classList.add("ready")}requestAnimationFrame(Gf);
