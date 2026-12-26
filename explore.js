(()=>{var el="169";var uf=0,Vl=1,lf=2;var Ca=1,cf=2,qn=3,mi=0,Jt=1,on=2,di=0,fs=1,Hl=2,Gl=3,Wl=4,hf=5,Ui=100,ff=101,df=102,pf=103,mf=104,gf=200,_f=201,vf=202,xf=203,No=204,Fo=205,yf=206,bf=207,Mf=208,Sf=209,wf=210,Ef=211,Tf=212,Af=213,Cf=214,Oo=0,Bo=1,zo=2,gs=3,ko=4,Vo=5,Ho=6,Go=7,tl=0,Rf=1,Pf=2,pi=0,If=1,Lf=2,Df=3,Uf=4,Nf=5,Ff=6,Of=7;var Zc=300,_s=301,vs=302,Wo=303,Xo=304,Ra=306,qo=1e3,Oi=1001,Yo=1002,Zt=1003,Bf=1004;var br=1005;var wn=1006,eo=1007;var Bi=1008;var Zn=1009,Jc=1010,$c=1011,Ys=1012,nl=1013,zi=1014,Un=1015,tr=1016,il=1017,sl=1018,xs=1020,Kc=35902,Qc=1021,jc=1022,En=1023,eh=1024,th=1025,ds=1026,ys=1027,rl=1028,al=1029,nh=1030,ol=1031;var ul=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,Zo=35840,Jo=35841,$o=35842,Ko=35843,Qo=36196,jo=37492,eu=37496,tu=37808,nu=37809,iu=37810,su=37811,ru=37812,au=37813,ou=37814,uu=37815,lu=37816,cu=37817,hu=37818,fu=37819,du=37820,pu=37821,$r=36492,mu=36494,gu=36495,ih=36283,_u=36284,vu=36285,xu=36286;var Qr=2300,yu=2301,to=2302,Xl=2400,ql=2401,Yl=2402;var zf=3200,kf=3201;var ll=0,Vf=1,fi="",hn="srgb",bi="srgb-linear",cl="display-p3",Pa="display-p3-linear",jr="linear",at="srgb",ea="rec709",ta="p3";var Ji=7680;var Zl=519,Hf=512,Gf=513,Wf=514,sh=515,Xf=516,qf=517,Yf=518,Zf=519,Jl=35044;var $l="300 es",Yn=2e3,na=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,bu=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Yt(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function io(i,e,t){return(1-t)*i+t*e}function Ns(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class i{constructor(e,t,n,s,r,a,o,u,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,l)}set(e,t,n,s,r,a,o,u,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=u,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],l=n[1],c=n[4],h=n[7],d=n[2],m=n[5],_=n[8],y=s[0],p=s[3],f=s[6],S=s[1],b=s[4],w=s[7],U=s[2],A=s[5],T=s[8];return r[0]=a*y+o*S+u*U,r[3]=a*p+o*b+u*A,r[6]=a*f+o*w+u*T,r[1]=l*y+c*S+h*U,r[4]=l*p+c*b+h*A,r[7]=l*f+c*w+h*T,r[2]=d*y+m*S+_*U,r[5]=d*p+m*b+_*A,r[8]=d*f+m*w+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*u+s*r*l-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=c*a-o*l,d=o*u-c*r,m=l*r-a*u,_=t*h+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=h*y,e[1]=(s*l-c*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(c*t-s*u)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*u-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let u=Math.cos(r),l=Math.sin(r);return this.set(n*u,n*l,-n*(u*a+l*o)+a+e,-s*l,s*u,-s*(-l*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(so.makeScale(e,t)),this}rotate(e){return this.premultiply(so.makeRotation(-e)),this}translate(e,t){return this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},so=new Ue;function rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){let i=ia("canvas");return i.style.display="block",i}var Kl={};function Kr(i){i in Kl||(Kl[i]=!0,console.warn(i))}function Kf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Qf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ql=new Ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jl=new Ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fs={[bi]:{transfer:jr,primaries:ea,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[hn]:{transfer:at,primaries:ea,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Pa]:{transfer:jr,primaries:ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Ql)},[cl]:{transfer:at,primaries:ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Ql).convertLinearToSRGB()}},ed=new Set([bi,Pa]),Ke={enabled:!0,_workingColorSpace:bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ed.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Fs[e].toReference,s=Fs[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Fs[i].primaries},getTransfer:function(i){return i===fi?jr:Fs[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Fs[e].luminanceCoefficients)}};function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,Mu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=ia("canvas")),$i.width=e.width,$i.height=e.height;let n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},td=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nd=0,Kt=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=wn,a=Bi,o=En,u=Zn,l=i.DEFAULT_ANISOTROPY,c=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=nr(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Zc;Kt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,l=u[0],c=u[4],h=u[8],d=u[1],m=u[5],_=u[9],y=u[2],p=u[6],f=u[10];if(Math.abs(c-d)<.01&&Math.abs(h-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+y)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(m+1)/2,U=(f+1)/2,A=(c+d)/4,T=(h+y)/4,D=(_+p)/4;return b>w&&b>U?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=T/n):w>U?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=D/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=T/r,s=D/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(h-y)*(h-y)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(h-y)/S,this.z=(d-c)/S,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wu=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],y=r[a+3];if(o===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=y;return}if(h!==y||u!==d||l!==m||c!==_){let p=1-o,f=u*d+l*m+c*_+h*y,S=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let U=Math.sqrt(b),A=Math.atan2(U,f*S);p=Math.sin(p*A)/U,o=Math.sin(o*A)/U}let w=o*S;if(u=u*p+d*w,l=l*p+m*w,c=c*p+_*w,h=h*p+y*w,p===1-o){let U=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=U,l*=U,c*=U,h*=U}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],u=n[s+1],l=n[s+2],c=n[s+3],h=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+c*h+u*m-l*d,e[t+1]=u*_+c*d+l*h-o*m,e[t+2]=l*_+c*m+o*d-u*h,e[t+3]=c*_-o*h-u*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,l=o(n/2),c=o(s/2),h=o(r/2),d=u(n/2),m=u(s/2),_=u(r/2);switch(a){case"XYZ":this._x=d*c*h+l*m*_,this._y=l*m*h-d*c*_,this._z=l*c*_+d*m*h,this._w=l*c*h-d*m*_;break;case"YXZ":this._x=d*c*h+l*m*_,this._y=l*m*h-d*c*_,this._z=l*c*_-d*m*h,this._w=l*c*h+d*m*_;break;case"ZXY":this._x=d*c*h-l*m*_,this._y=l*m*h+d*c*_,this._z=l*c*_+d*m*h,this._w=l*c*h-d*m*_;break;case"ZYX":this._x=d*c*h-l*m*_,this._y=l*m*h+d*c*_,this._z=l*c*_-d*m*h,this._w=l*c*h+d*m*_;break;case"YZX":this._x=d*c*h+l*m*_,this._y=l*m*h+d*c*_,this._z=l*c*_-d*m*h,this._w=l*c*h-d*m*_;break;case"XZY":this._x=d*c*h-l*m*_,this._y=l*m*h-d*c*_,this._z=l*c*_+d*m*h,this._w=l*c*h+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],l=t[2],c=t[6],h=t[10],d=n+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-u)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(c-u)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(u+c)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(u+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*u,this._y=s*c+a*u+r*o-n*l,this._z=r*c+a*l+n*u-s*o,this._w=a*c-n*o-s*u-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let u=1-o*o;if(u<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(u),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+u*l+a*h-o*c,this.y=n+u*c+o*l-r*h,this.z=s+u*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new L,ec=new _i,$n=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Sr.subVectors(this.max,Os),Ki.subVectors(e.a,Os),Qi.subVectors(e.b,Os),ji.subVectors(e.c,Os),ai.subVectors(Qi,Ki),oi.subVectors(ji,Qi),Ai.subVectors(Ki,ji);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ai.z,Ai.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ai.z,0,-Ai.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ai.y,Ai.x,0];return!uo(t,Ki,Qi,ji,Sr)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,Ki,Qi,ji,Sr))?!1:(wr.crossVectors(ai,oi),t=[wr.x,wr.y,wr.z],uo(t,Ki,Qi,ji,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,Mr=new $n,Ki=new L,Qi=new L,ji=new L,ai=new L,oi=new L,Ai=new L,Os=new L,Sr=new L,wr=new L,Ci=new L;function uo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),u=e.dot(Ci),l=t.dot(Ci),c=n.dot(Ci);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>o)return!1}return!0}var id=new $n,Bs=new L,lo=new L,vi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(lo)),this.expandByPoint(Bs.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new L,co=new L,Er=new L,ui=new L,ho=new L,Tr=new L,fo=new L,Zs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){co.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(co);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=ui.dot(this.direction),u=-ui.dot(Er),l=ui.lengthSq(),c=Math.abs(1-a*a),h,d,m,_;if(c>0)if(h=a*u-o,d=a*o-u,_=r*c,h>=0)if(d>=-_)if(d<=_){let y=1/c;h*=y,d*=y,m=h*(h+a*d+2*o)+d*(a*h+d+2*u)+l}else d=r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*u)+l;else d=-r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*u)+l;else d<=-_?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-u),r),m=-h*h+d*(d+2*u)+l):d<=_?(h=0,d=Math.min(Math.max(-r,-u),r),m=d*(d+2*u)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-u),r),m=-h*h+d*(d+2*u)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(co).addScaledVector(Er,d),m}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,u=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,u=(e.min.z-d.z)*h),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){ho.subVectors(t,e),Tr.subVectors(n,e),fo.crossVectors(ho,Tr);let a=this.direction.dot(fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,e);let u=o*this.direction.dot(Tr.crossVectors(ui,Tr));if(u<0)return null;let l=o*this.direction.dot(ho.cross(ui));if(l<0||u+l>a)return null;let c=-o*ui.dot(fo);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,a,o,u,l,c,h,d,m,_,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,l,c,h,d,m,_,y,p)}set(e,t,n,s,r,a,o,u,l,c,h,d,m,_,y,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=u,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=m,f[7]=_,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*c,m=a*h,_=o*c,y=o*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=m+_*l,t[5]=d-y*l,t[9]=-o*u,t[2]=y-d*l,t[6]=_+m*l,t[10]=a*u}else if(e.order==="YXZ"){let d=u*c,m=u*h,_=l*c,y=l*h;t[0]=d+y*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=m*o-_,t[6]=y+d*o,t[10]=a*u}else if(e.order==="ZXY"){let d=u*c,m=u*h,_=l*c,y=l*h;t[0]=d-y*o,t[4]=-a*h,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*c,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let d=a*c,m=a*h,_=o*c,y=o*h;t[0]=u*c,t[4]=_*l-m,t[8]=d*l+y,t[1]=u*h,t[5]=y*l+d,t[9]=m*l-_,t[2]=-l,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let d=a*u,m=a*l,_=o*u,y=o*l;t[0]=u*c,t[4]=y-d*h,t[8]=_*h+m,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=m*h+_,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*u,m=a*l,_=o*u,y=o*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=d*h+y,t[5]=a*c,t[9]=m*h-_,t[2]=_*h-m,t[6]=o*c,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sd,e,rd)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),li.crossVectors(n,rn),li.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),li.crossVectors(n,rn)),li.normalize(),Ar.crossVectors(rn,li),s[0]=li.x,s[4]=Ar.x,s[8]=rn.x,s[1]=li.y,s[5]=Ar.y,s[9]=rn.y,s[2]=li.z,s[6]=Ar.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],l=n[12],c=n[1],h=n[5],d=n[9],m=n[13],_=n[2],y=n[6],p=n[10],f=n[14],S=n[3],b=n[7],w=n[11],U=n[15],A=s[0],T=s[4],D=s[8],Y=s[12],g=s[1],M=s[5],V=s[9],z=s[13],G=s[2],$=s[6],B=s[10],Q=s[14],H=s[3],se=s[7],he=s[11],_e=s[15];return r[0]=a*A+o*g+u*G+l*H,r[4]=a*T+o*M+u*$+l*se,r[8]=a*D+o*V+u*B+l*he,r[12]=a*Y+o*z+u*Q+l*_e,r[1]=c*A+h*g+d*G+m*H,r[5]=c*T+h*M+d*$+m*se,r[9]=c*D+h*V+d*B+m*he,r[13]=c*Y+h*z+d*Q+m*_e,r[2]=_*A+y*g+p*G+f*H,r[6]=_*T+y*M+p*$+f*se,r[10]=_*D+y*V+p*B+f*he,r[14]=_*Y+y*z+p*Q+f*_e,r[3]=S*A+b*g+w*G+U*H,r[7]=S*T+b*M+w*$+U*se,r[11]=S*D+b*V+w*B+U*he,r[15]=S*Y+b*z+w*Q+U*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],l=e[13],c=e[2],h=e[6],d=e[10],m=e[14],_=e[3],y=e[7],p=e[11],f=e[15];return _*(+r*u*h-s*l*h-r*o*d+n*l*d+s*o*m-n*u*m)+y*(+t*u*m-t*l*d+r*a*d-s*a*m+s*l*c-r*u*c)+p*(+t*l*h-t*o*m-r*a*h+n*a*m+r*o*c-n*l*c)+f*(-s*o*c-t*u*h+t*o*d+s*a*h-n*a*d+n*u*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=e[9],d=e[10],m=e[11],_=e[12],y=e[13],p=e[14],f=e[15],S=h*p*l-y*d*l+y*u*m-o*p*m-h*u*f+o*d*f,b=_*d*l-c*p*l-_*u*m+a*p*m+c*u*f-a*d*f,w=c*y*l-_*h*l+_*o*m-a*y*m-c*o*f+a*h*f,U=_*h*u-c*y*u-_*o*d+a*y*d+c*o*p-a*h*p,A=t*S+n*b+s*w+r*U;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=S*T,e[1]=(y*d*r-h*p*r-y*s*m+n*p*m+h*s*f-n*d*f)*T,e[2]=(o*p*r-y*u*r+y*s*l-n*p*l-o*s*f+n*u*f)*T,e[3]=(h*u*r-o*d*r-h*s*l+n*d*l+o*s*m-n*u*m)*T,e[4]=b*T,e[5]=(c*p*r-_*d*r+_*s*m-t*p*m-c*s*f+t*d*f)*T,e[6]=(_*u*r-a*p*r-_*s*l+t*p*l+a*s*f-t*u*f)*T,e[7]=(a*d*r-c*u*r+c*s*l-t*d*l-a*s*m+t*u*m)*T,e[8]=w*T,e[9]=(_*h*r-c*y*r-_*n*m+t*y*m+c*n*f-t*h*f)*T,e[10]=(a*y*r-_*o*r+_*n*l-t*y*l-a*n*f+t*o*f)*T,e[11]=(c*o*r-a*h*r-c*n*l+t*h*l+a*n*m-t*o*m)*T,e[12]=U*T,e[13]=(c*y*s-_*h*s+_*n*d-t*y*d-c*n*p+t*h*p)*T,e[14]=(_*o*s-a*y*s-_*n*u+t*y*u+a*n*p-t*o*p)*T,e[15]=(a*h*s-c*o*s+c*n*u-t*h*u-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*u,l*u+s*o,0,l*o+s*u,c*o+n,c*u-s*a,0,l*u-s*o,c*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,l=r+r,c=a+a,h=o+o,d=r*l,m=r*c,_=r*h,y=a*c,p=a*h,f=o*h,S=u*l,b=u*c,w=u*h,U=n.x,A=n.y,T=n.z;return s[0]=(1-(y+f))*U,s[1]=(m+w)*U,s[2]=(_-b)*U,s[3]=0,s[4]=(m-w)*A,s[5]=(1-(d+f))*A,s[6]=(p+S)*A,s[7]=0,s[8]=(_+b)*T,s[9]=(p-S)*T,s[10]=(1-(d+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let l=1/r,c=1/a,h=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=c,bn.elements[5]*=c,bn.elements[6]*=c,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yn){let u=this.elements,l=2*r/(t-e),c=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(o===Yn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===na)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=c,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn){let u=this.elements,l=1/(t-e),c=1/(n-s),h=1/(a-r),d=(t+e)*l,m=(n+s)*c,_,y;if(o===Yn)_=(a+r)*h,y=-2*h;else if(o===na)_=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*l,u[4]=0,u[8]=0,u[12]=-d,u[1]=0,u[5]=2*c,u[9]=0,u[13]=-m,u[2]=0,u[6]=0,u[10]=y,u[14]=-_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new L,bn=new tt,sd=new L(0,0,0),rd=new L(1,1,1),li=new L,Ar=new L,rn=new L,tc=new tt,nc=new _i,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],l=s[5],c=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ad=0,ic=new L,ts=new _i,Gn=new tt,Cr=new L,zs=new L,od=new L,ud=new _i,sc=new L(1,0,0),rc=new L(0,1,0),ac=new L(0,0,1),oc={type:"added"},ld={type:"removed"},ns={type:"childadded",child:null},po={type:"childremoved",child:null},bt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Tn,n=new _i,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ue}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return ic.copy(e).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(zs,Cr,this.up):Gn.lookAt(Cr,zs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Gn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ld),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){let h=u[l];r(e.shapes,h)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let u=[];for(let l in o){let c=o[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new L(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new L,Wn=new L,mo=new L,Xn=new L,is=new L,ss=new L,uc=new L,go=new L,_o=new L,vo=new L,xo=new et,yo=new et,bo=new et,Ni=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Wn.subVectors(n,t),mo.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(Wn),u=Mn.dot(mo),l=Wn.dot(Wn),c=Wn.dot(mo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*u-o*c)*d,_=(a*c-o*u)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,Xn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Xn.x),u.addScaledVector(a,Xn.y),u.addScaledVector(o,Xn.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return xo.setScalar(0),yo.setScalar(0),bo.setScalar(0),xo.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xo,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(bo,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Wn.subVectors(e,t),Mn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),go.subVectors(e,n);let u=is.dot(go),l=ss.dot(go);if(u<=0&&l<=0)return t.copy(n);_o.subVectors(e,s);let c=is.dot(_o),h=ss.dot(_o);if(c>=0&&h<=c)return t.copy(s);let d=u*h-c*l;if(d<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(n).addScaledVector(is,a);vo.subVectors(e,r);let m=is.dot(vo),_=ss.dot(vo);if(_>=0&&m<=_)return t.copy(r);let y=m*l-u*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(ss,o);let p=c*_-m*h;if(p<=0&&h-c>=0&&m-_>=0)return uc.subVectors(r,s),o=(h-c)/(h-c+(m-_)),t.copy(s).addScaledVector(uc,o);let f=1/(p+y+d);return a=y*f,o=d*f,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Mo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Jf(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Mo(a,r,e+1/3),this.g=Mo(a,r,e),this.b=Mo(a,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ke.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Yt(Ut.r*255,0,255))*65536+Math.round(Yt(Ut.g*255,0,255))*256+Math.round(Yt(Ut.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,l,c=(o+a)/2;if(o===a)u=0,l=0;else{let h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case n:u=(s-r)/h+(s<r?6:0);break;case s:u=(r-n)/h+2;break;case r:u=(n-s)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=hn){Ke.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Rr);let n=io(ci.h,Rr.h,t),s=io(ci.s,Rr.s,t),r=io(ci.l,Rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Re;Re.NAMES=ah;var cd=0,Kn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=fs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Fo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mt=new L,Pr=new ke,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}};var aa=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},hd=0,cn=new tt,So=new bt,rs=new L,an=new $n,ks=new $n,yt=new L,fn=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?oa:aa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(an.min,ks.min),an.expandByPoint(yt),yt.addVectors(an.max,ks.max),an.expandByPoint(yt)):(an.expandByPoint(ks.min),an.expandByPoint(ks.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],u=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)yt.fromBufferAttribute(o,l),u&&(rs.fromBufferAttribute(e,l),yt.add(rs)),s=Math.max(s,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let D=0;D<n.count;D++)o[D]=new L,u[D]=new L;let l=new L,c=new L,h=new L,d=new ke,m=new ke,_=new ke,y=new L,p=new L;function f(D,Y,g){l.fromBufferAttribute(n,D),c.fromBufferAttribute(n,Y),h.fromBufferAttribute(n,g),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,Y),_.fromBufferAttribute(r,g),c.sub(l),h.sub(l),m.sub(d),_.sub(d);let M=1/(m.x*_.y-_.x*m.y);isFinite(M)&&(y.copy(c).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(M),p.copy(h).multiplyScalar(m.x).addScaledVector(c,-_.x).multiplyScalar(M),o[D].add(y),o[Y].add(y),o[g].add(y),u[D].add(p),u[Y].add(p),u[g].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,Y=S.length;D<Y;++D){let g=S[D],M=g.start,V=g.count;for(let z=M,G=M+V;z<G;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new L,w=new L,U=new L,A=new L;function T(D){U.fromBufferAttribute(s,D),A.copy(U);let Y=o[D];b.copy(Y),b.sub(U.multiplyScalar(U.dot(Y))).normalize(),w.crossVectors(A,Y);let M=w.dot(u[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,M)}for(let D=0,Y=S.length;D<Y;++D){let g=S[D],M=g.start,V=g.count;for(let z=M,G=M+V;z<G;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,u=new L,l=new L,c=new L,h=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){let _=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(c),u.add(c),l.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,u.x,u.y,u.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,u){let l=o.array,c=o.itemSize,h=o.normalized,d=new l.constructor(u.length*c),m=0,_=0;for(let y=0,p=u.length;y<p;y++){o.isInterleavedBufferAttribute?m=u[y]*o.data.stride+o.offset:m=u[y]*c;for(let f=0;f<c;f++)d[_++]=l[m++]}return new Ct(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],l=e(u,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let u=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],m=e(d,n);u.push(m)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let l=n[u];e.data.attributes[u]=l.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],c=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];c.push(m.toJSON(e.data))}c.length>0&&(s[u]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,m=h.length;d<m;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lc=new tt,Ri=new Zs,Ir=new vi,cc=new L,Lr=new L,Dr=new L,Ur=new L,wo=new L,Nr=new L,hc=new L,Fr=new L,gt=class extends bt{constructor(e=new fn,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let u=0,l=r.length;u<l;u++){let c=o[u],h=r[u];c!==0&&(wo.fromBufferAttribute(h,e),a?Nr.addScaledVector(wo,c):Nr.addScaledVector(wo.sub(t),c))}t.add(Nr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Ir.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Ir,cc)===null||Ri.origin.distanceToSquared(cc)>(e.far-e.near)**2))&&(lc.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(lc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let p=d[_],f=a[p.materialIndex],S=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=S,U=b;w<U;w+=3){let A=o.getX(w),T=o.getX(w+1),D=o.getX(w+2);s=Or(this,f,e,n,l,c,h,A,T,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=_,f=y;p<f;p+=3){let S=o.getX(p),b=o.getX(p+1),w=o.getX(p+2);s=Or(this,a,e,n,l,c,h,S,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let p=d[_],f=a[p.materialIndex],S=Math.max(p.start,m.start),b=Math.min(u.count,Math.min(p.start+p.count,m.start+m.count));for(let w=S,U=b;w<U;w+=3){let A=w,T=w+1,D=w+2;s=Or(this,f,e,n,l,c,h,A,T,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(u.count,m.start+m.count);for(let p=_,f=y;p<f;p+=3){let S=p,b=p+1,w=p+2;s=Or(this,a,e,n,l,c,h,S,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function fd(i,e,t,n,s,r,a,o){let u;if(e.side===Jt?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===mi,o),u===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fr);return l<t.near||l>t.far?null:{distance:l,point:Fr.clone(),object:i}}function Or(i,e,t,n,s,r,a,o,u,l){i.getVertexPosition(o,Lr),i.getVertexPosition(u,Dr),i.getVertexPosition(l,Ur);let c=fd(i,e,t,n,Lr,Dr,Ur,hc);if(c){let h=new L;Ni.getBarycoord(hc,Lr,Dr,Ur,h),s&&(c.uv=Ni.getInterpolatedAttribute(s,o,u,l,h,new ke)),r&&(c.uv1=Ni.getInterpolatedAttribute(r,o,u,l,h,new ke)),a&&(c.normal=Ni.getInterpolatedAttribute(a,o,u,l,h,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:u,c:l,normal:new L,materialIndex:0};Ni.getNormal(Lr,Dr,Ur,d.normal),c.face=d,c.barycoord=h}return c}var yi=class i extends fn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],l=[],c=[],h=[],d=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2));function _(y,p,f,S,b,w,U,A,T,D,Y){let g=w/T,M=U/D,V=w/2,z=U/2,G=A/2,$=T+1,B=D+1,Q=0,H=0,se=new L;for(let he=0;he<B;he++){let _e=he*M-z;for(let Be=0;Be<$;Be++){let Fe=Be*g-V;se[y]=Fe*S,se[p]=_e*b,se[f]=G,l.push(se.x,se.y,se.z),se[y]=0,se[p]=0,se[f]=A>0?1:-1,c.push(se.x,se.y,se.z),h.push(Be/T),h.push(1-he/D),Q+=1}}for(let he=0;he<D;he++)for(let _e=0;_e<T;_e++){let Be=d+_e+$*he,Fe=d+_e+$*(he+1),W=d+(_e+1)+$*(he+1),K=d+(_e+1)+$*he;u.push(Be,Fe,K),u.push(Fe,W,K),H+=6}o.addGroup(m,H,Y),m+=H,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var pd={clone:bs,merge:zt},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ua=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new L,fc=new ke,dc=new ke,Nt=class extends ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bu*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,fc,dc),t.subVectors(dc,fc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/l,s*=a.width/u,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=1,Eu=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(as,os,e,t);s.layers=this.layers,this.add(s);let r=new Nt(as,os,e,t);r.layers=this.layers,this.add(r);let a=new Nt(as,os,e,t);a.layers=this.layers,this.add(a);let o=new Nt(as,os,e,t);o.layers=this.layers,this.add(o);let u=new Nt(as,os,e,t);u.layers=this.layers,this.add(u);let l=new Nt(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(h,d,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},la=class extends Kt{constructor(e,t,n,s,r,a,o,u,l,c){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,n,s,r,a,o,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tu=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:di});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=wn),new Eu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Eo=new L,_d=new L,vd=new Ue,Sn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eo.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vd.getNormalMatrix(e),s=this.coplanarPoint(Eo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new vi,Br=new L,$s=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],u=s[3],l=s[4],c=s[5],h=s[6],d=s[7],m=s[8],_=s[9],y=s[10],p=s[11],f=s[12],S=s[13],b=s[14],w=s[15];if(n[0].setComponents(u-r,d-l,p-m,w-f).normalize(),n[1].setComponents(u+r,d+l,p+m,w+f).normalize(),n[2].setComponents(u+a,d+c,p+_,w+S).normalize(),n[3].setComponents(u-a,d-c,p-_,w-S).normalize(),n[4].setComponents(u-o,d-h,p-y,w-b).normalize(),t===Yn)n[5].setComponents(u+o,d+h,p+y,w+b).normalize();else if(t===na)n[5].setComponents(o,h,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xd(i){let e=new WeakMap;function t(o,u){let l=o.array,c=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(u,d),i.bufferData(u,l,c),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,u,l){let c=u.array,h=u.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,c);else{h.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<h.length;m++){let _=h[d],y=h[m];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,h[d]=y)}h.length=d+1;for(let m=0,_=h.length;m<_;m++){let y=h[m];i.bufferSubData(l,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,u),l.version=o.version}}return{get:s,remove:r,update:a}}var ki=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),l=o+1,c=u+1,h=e/o,d=t/u,m=[],_=[],y=[],p=[];for(let f=0;f<c;f++){let S=f*d-a;for(let b=0;b<l;b++){let w=b*h-r;_.push(w,-S,0),y.push(0,0,1),p.push(b/o),p.push(1-f/u)}}for(let f=0;f<u;f++)for(let S=0;S<o;S++){let b=S+l*f,w=S+l*(f+1),U=S+1+l*(f+1),A=S+1+l*f;m.push(b,w,A),m.push(w,U,A)}this.setIndex(m),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xd=`vec3 transformedNormal = objectNormal;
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
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`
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
}`,Qd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,f0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,v0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,x0=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,J0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ap=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Kp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:yd,alphahash_pars_fragment:bd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:wd,alphatest_pars_fragment:Ed,aomap_fragment:Td,aomap_pars_fragment:Ad,batching_pars_vertex:Cd,batching_vertex:Rd,begin_vertex:Pd,beginnormal_vertex:Id,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Bd,color_fragment:zd,color_pars_fragment:kd,color_pars_vertex:Vd,color_vertex:Hd,common:Gd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:qd,displacementmap_vertex:Yd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:$d,colorspace_pars_fragment:Kd,envmap_fragment:Qd,envmap_common_pars_fragment:jd,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:f0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:u0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:_0,lights_physical_pars_fragment:v0,lights_fragment_begin:x0,lights_fragment_maps:y0,lights_fragment_end:b0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:E0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:C0,map_particle_pars_fragment:R0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:I0,morphinstance_vertex:L0,morphcolor_vertex:D0,morphnormal_vertex:U0,morphtarget_pars_vertex:N0,morphtarget_vertex:F0,normal_fragment_begin:O0,normal_fragment_maps:B0,normal_pars_fragment:z0,normal_pars_vertex:k0,normal_vertex:V0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:q0,opaque_fragment:Y0,packing:Z0,premultiplied_alpha_fragment:J0,project_vertex:$0,dithering_fragment:K0,dithering_pars_fragment:Q0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:op,skinnormal_vertex:up,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:fp,transmission_fragment:dp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:vp,background_vert:xp,background_frag:yp,backgroundCube_vert:bp,backgroundCube_frag:Mp,cube_vert:Sp,cube_frag:wp,depth_vert:Ep,depth_frag:Tp,distanceRGBA_vert:Ap,distanceRGBA_frag:Cp,equirect_vert:Rp,equirect_frag:Pp,linedashed_vert:Ip,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Up,meshlambert_vert:Np,meshlambert_frag:Fp,meshmatcap_vert:Op,meshmatcap_frag:Bp,meshnormal_vert:zp,meshnormal_frag:kp,meshphong_vert:Vp,meshphong_frag:Hp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:Yp,points_frag:Zp,shadow_vert:Jp,shadow_frag:$p,sprite_vert:Kp,sprite_frag:Qp},ie={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Dn={basic:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Re(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:zt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:zt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Re(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:zt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:zt([ie.points,ie.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:zt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:zt([ie.common,ie.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:zt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:zt([ie.sprite,ie.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:zt([ie.common,ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:zt([ie.lights,ie.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Dn.physical={uniforms:zt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var zr={r:0,b:0,g:0},Ii=new Tn,jp=new tt;function e1(i,e,t,n,s,r,a){let o=new Re(0),u=r===!0?0:1,l,c,h=null,d=0,m=null;function _(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function y(S){let b=!1,w=_(S);w===null?f(o,u):w&&w.isColor&&(f(w,1),b=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,b){let w=_(b);w&&(w.isCubeTexture||w.mapping===Ra)?(c===void 0&&(c=new gt(new yi(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:bs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ii.copy(b.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jp.makeRotationFromEuler(Ii)),c.material.toneMapped=Ke.getTransfer(w.colorSpace)!==at,(h!==w||d!==w.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,m=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new gt(new ki(2,2),new Nn({name:"BackgroundMaterial",uniforms:bs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(w.colorSpace)!==at,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,m=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,b){S.getRGB(zr,oh(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),u=b,f(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(S){u=S,f(o,u)},render:y,addToRenderList:p}}function t1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(g,M,V,z,G){let $=!1,B=h(z,V,M);r!==B&&(r=B,l(r.object)),$=m(g,z,V,G),$&&_(g,z,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(g,M,V,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function u(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function c(g){return i.deleteVertexArray(g)}function h(g,M,V){let z=V.wireframe===!0,G=n[g.id];G===void 0&&(G={},n[g.id]=G);let $=G[M.id];$===void 0&&($={},G[M.id]=$);let B=$[z];return B===void 0&&(B=d(u()),$[z]=B),B}function d(g){let M=[],V=[],z=[];for(let G=0;G<t;G++)M[G]=0,V[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:V,attributeDivisors:z,object:g,attributes:{},index:null}}function m(g,M,V,z){let G=r.attributes,$=M.attributes,B=0,Q=V.getAttributes();for(let H in Q)if(Q[H].location>=0){let he=G[H],_e=$[H];if(_e===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(_e=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(_e=g.instanceColor)),he===void 0||he.attribute!==_e||_e&&he.data!==_e.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function _(g,M,V,z){let G={},$=M.attributes,B=0,Q=V.getAttributes();for(let H in Q)if(Q[H].location>=0){let he=$[H];he===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(he=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(he=g.instanceColor));let _e={};_e.attribute=he,he&&he.data&&(_e.data=he.data),G[H]=_e,B++}r.attributes=G,r.attributesNum=B,r.index=z}function y(){let g=r.newAttributes;for(let M=0,V=g.length;M<V;M++)g[M]=0}function p(g){f(g,0)}function f(g,M){let V=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;V[g]=1,z[g]===0&&(i.enableVertexAttribArray(g),z[g]=1),G[g]!==M&&(i.vertexAttribDivisor(g,M),G[g]=M)}function S(){let g=r.newAttributes,M=r.enabledAttributes;for(let V=0,z=M.length;V<z;V++)M[V]!==g[V]&&(i.disableVertexAttribArray(V),M[V]=0)}function b(g,M,V,z,G,$,B){B===!0?i.vertexAttribIPointer(g,M,V,G,$):i.vertexAttribPointer(g,M,V,z,G,$)}function w(g,M,V,z){y();let G=z.attributes,$=V.getAttributes(),B=M.defaultAttributeValues;for(let Q in $){let H=$[Q];if(H.location>=0){let se=G[Q];if(se===void 0&&(Q==="instanceMatrix"&&g.instanceMatrix&&(se=g.instanceMatrix),Q==="instanceColor"&&g.instanceColor&&(se=g.instanceColor)),se!==void 0){let he=se.normalized,_e=se.itemSize,Be=e.get(se);if(Be===void 0)continue;let Fe=Be.buffer,W=Be.type,K=Be.bytesPerElement,fe=W===i.INT||W===i.UNSIGNED_INT||se.gpuType===nl;if(se.isInterleavedBufferAttribute){let ue=se.data,Ee=ue.stride,Me=se.offset;if(ue.isInstancedInterleavedBuffer){for(let ze=0;ze<H.locationSize;ze++)f(H.location+ze,ue.meshPerAttribute);g.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ze=0;ze<H.locationSize;ze++)p(H.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ze=0;ze<H.locationSize;ze++)b(H.location+ze,_e/H.locationSize,W,he,Ee*K,(Me+_e/H.locationSize*ze)*K,fe)}else{if(se.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)f(H.location+ue,se.meshPerAttribute);g.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ue=0;ue<H.locationSize;ue++)b(H.location+ue,_e/H.locationSize,W,he,_e*K,_e/H.locationSize*ue*K,fe)}}else if(B!==void 0){let he=B[Q];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(H.location,he);break;case 3:i.vertexAttrib3fv(H.location,he);break;case 4:i.vertexAttrib4fv(H.location,he);break;default:i.vertexAttrib1fv(H.location,he)}}}}S()}function U(){D();for(let g in n){let M=n[g];for(let V in M){let z=M[V];for(let G in z)c(z[G].object),delete z[G];delete M[V]}delete n[g]}}function A(g){if(n[g.id]===void 0)return;let M=n[g.id];for(let V in M){let z=M[V];for(let G in z)c(z[G].object),delete z[G];delete M[V]}delete n[g.id]}function T(g){for(let M in n){let V=n[M];if(V[g.id]===void 0)continue;let z=V[g.id];for(let G in z)c(z[G].object),delete z[G];delete V[g.id]}}function D(){Y(),a=!0,r!==s&&(r=s,l(r.object))}function Y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:Y,dispose:U,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function n1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let _=0;_<h;_++)m+=c[_];t.update(m,n,1)}function u(l,c,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],c[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,c,0,d,0,h);let _=0;for(let y=0;y<h;y++)_+=c[y];for(let y=0;y<d.length;y++)t.update(_,n,d[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function i1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==En&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let D=T===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!D)}function u(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:U,maxSamples:A}}function s1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new Ue,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,m){let _=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,f=i.get(h);if(!s||_===null||_.length===0||r&&!p)r?c(null):l();else{let S=r?0:n,b=S*4,w=f.clippingState||null;u.value=w,w=c(_,d,b,m);for(let U=0;U!==b;++U)w[U]=t[U];f.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,d,m,_){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=u.value,_!==!0||p===null){let f=m+y*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,w=m;b!==y;++b,w+=4)a.copy(h[b]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}u.value=p,u.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function r1(i){let e=new WeakMap;function t(a,o){return o===Wo?a.mapping=_s:o===Xo&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wo||o===Xo)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let l=new Tu(u.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ca=class extends ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,u=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cs=4,pc=[.125,.215,.35,.446,.526,.582],Fi=20,To=new ca,mc=new Re,Ao=null,Co=0,Ro=0,Po=!1,Di=(1+Math.sqrt(5))/2,us=1/Di,gc=[new L(-Di,us,0),new L(Di,us,0),new L(-us,0,Di),new L(us,0,Di),new L(0,Di,-us),new L(0,Di,us),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ao=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Co,Ro),this._renderer.xr.enabled=Po,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:tr,format:En,colorSpace:bi,depthBuffer:!1},s=_c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a1(r)),this._blurMaterial=o1(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,n,s){let o=new Nt(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(mc),c.toneMapping=pi,c.autoClear=!1;let m=new xi({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),_=new gt(new yi,m),y=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,y=!0):(m.color.copy(mc),y=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(o.up.set(0,u[f],0),o.lookAt(l[f],0,0)):S===1?(o.up.set(0,0,u[f]),o.lookAt(0,l[f],0)):(o.up.set(0,u[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;kr(s,S*b,f>2?b:0,b,b),c.setRenderTarget(s),y&&c.render(_,o),c.render(e,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_s||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let u=this._cubeSize;kr(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,To)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gc[(s-r-1)%gc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let u=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new gt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Fi-1),y=r/_,p=isFinite(r)?1+Math.floor(c*y):Fi;p>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fi}`);let f=[],S=0;for(let T=0;T<Fi;++T){let D=T/y,Y=Math.exp(-D*D/2);f.push(Y),T===0?S+=Y:T<p&&(S+=2*Y)}for(let T=0;T<f.length;T++)f[T]=f[T]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=_,d.mipInt.value=b-n;let w=this._sizeLods[s],U=3*w*(s>b-cs?s-b+cs:0),A=4*(this._cubeSize-w);kr(t,U,A,3*w,2*w),u.setRenderTarget(t),u.render(h,To)}};function a1(i){let e=[],t=[],n=[],s=i,r=i-cs+1+pc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let u=1/o;a>i-cs?u=pc[a-i+cs-1]:a===0&&(u=0),n.push(u);let l=1/(o-2),c=-l,h=1+l,d=[c,c,h,c,h,h,c,c,h,h,c,h],m=6,_=6,y=3,p=2,f=1,S=new Float32Array(y*_*m),b=new Float32Array(p*_*m),w=new Float32Array(f*_*m);for(let A=0;A<m;A++){let T=A%3*2/3-1,D=A>2?0:-1,Y=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];S.set(Y,y*_*A),b.set(d,p*_*A);let g=[A,A,A,A,A,A];w.set(g,f*_*A)}let U=new fn;U.setAttribute("position",new Ct(S,y)),U.setAttribute("uv",new Ct(b,p)),U.setAttribute("faceIndex",new Ct(w,f)),e.push(U),s>cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _c(i,e,t){let n=new Jn(i,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function o1(i,e,t){let n=new Float32Array(Fi),s=new L(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function vc(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function xc(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function u1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,l=u===Wo||u===Xo,c=u===_s||u===vs;if(l||c){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ha(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return l&&m&&m.height>0||c&&m&&s(m)?(t===null&&(t=new ha(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let u=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&u++;return u===l}function r(o){let u=o.target;u.removeEventListener("dispose",r);let l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function l1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function c1(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let y=d.morphAttributes[_];for(let p=0,f=y.length;p<f;p++)e.remove(y[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function u(h){let d=h.attributes;for(let _ in d)e.update(d[_],i.ARRAY_BUFFER);let m=h.morphAttributes;for(let _ in m){let y=m[_];for(let p=0,f=y.length;p<f;p++)e.update(y[p],i.ARRAY_BUFFER)}}function l(h){let d=[],m=h.index,_=h.attributes.position,y=0;if(m!==null){let S=m.array;y=m.version;for(let b=0,w=S.length;b<w;b+=3){let U=S[b+0],A=S[b+1],T=S[b+2];d.push(U,A,A,T,T,U)}}else if(_!==void 0){let S=_.array;y=_.version;for(let b=0,w=S.length/3-1;b<w;b+=3){let U=b+0,A=b+1,T=b+2;d.push(U,A,A,T,T,U)}}else return;let p=new(rh(d)?oa:aa)(d,1);p.version=y;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function c(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:u,getWireframeAttribute:c}}function h1(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function u(d,m){i.drawElements(n,m,r,d*a),t.update(m,n,1)}function l(d,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,d*a,_),t.update(m,n,_))}function c(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let p=0;for(let f=0;f<_;f++)p+=m[f];t.update(p,n,1)}function h(d,m,_,y){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/a,m[f],y[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,_);let f=0;for(let S=0;S<_;S++)f+=m[S];for(let S=0;S<y.length;S++)t.update(f,n,y[S])}}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function f1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function d1(i,e,t){let n=new WeakMap,s=new et;function r(a,o,u){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let Y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",Y)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;m===!0&&(b=1),_===!0&&(b=2),y===!0&&(b=3);let w=o.attributes.position.count*b,U=1;w>e.maxTextureSize&&(U=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*U*4*h),T=new ra(A,w,U,h);T.type=Un,T.needsUpdate=!0;let D=b*4;for(let g=0;g<h;g++){let M=p[g],V=f[g],z=S[g],G=w*U*4*g;for(let $=0;$<M.count;$++){let B=$*D;m===!0&&(s.fromBufferAttribute(M,$),A[G+B+0]=s.x,A[G+B+1]=s.y,A[G+B+2]=s.z,A[G+B+3]=0),_===!0&&(s.fromBufferAttribute(V,$),A[G+B+4]=s.x,A[G+B+5]=s.y,A[G+B+6]=s.z,A[G+B+7]=0),y===!0&&(s.fromBufferAttribute(z,$),A[G+B+8]=s.x,A[G+B+9]=s.y,A[G+B+10]=s.z,A[G+B+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new ke(w,U)},n.set(o,d),o.addEventListener("dispose",Y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let _=o.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function p1(i,e,t,n){let s=new WeakMap;function r(u){let l=n.render.frame,c=u.geometry,h=e.get(u,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,l))),u.isSkinnedMesh){let d=u.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(u){let l=u.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var fa=class extends Kt{constructor(e,t,n,s,r,a,o,u,l,c=ds){if(c!==ds&&c!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ds&&(n=zi),n===void 0&&c===ys&&(n=xs),super(null,s,r,a,o,u,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zt,this.minFilter=u!==void 0?u:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lh=new Kt,yc=new fa(1,1),ch=new ra,hh=new wu,fh=new la,bc=[],Mc=[],Sc=new Float32Array(16),wc=new Float32Array(9),Ec=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ia(i,e){let t=Mc[e];t===void 0&&(t=new Int32Array(e),Mc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Ec.set(n),i.uniformMatrix2fv(this.addr,!1,Ec),vt(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;wc.set(n),i.uniformMatrix3fv(this.addr,!1,wc),vt(t,n)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Sc.set(n),i.uniformMatrix4fv(this.addr,!1,Sc),vt(t,n)}}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function T1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yc.compareFunction=sh,r=yc):r=lh,t.setTexture2D(e||r,s)}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hh,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fh,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ch,s)}function U1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return _1;case 35666:return v1;case 35674:return x1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}function N1(i,e){i.uniform1fv(this.addr,e)}function F1(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function O1(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function B1(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function z1(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k1(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V1(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H1(i,e){i.uniform1iv(this.addr,e)}function G1(i,e){i.uniform2iv(this.addr,e)}function W1(i,e){i.uniform3iv(this.addr,e)}function X1(i,e){i.uniform4iv(this.addr,e)}function q1(i,e){i.uniform1uiv(this.addr,e)}function Y1(i,e){i.uniform2uiv(this.addr,e)}function Z1(i,e){i.uniform3uiv(this.addr,e)}function J1(i,e){i.uniform4uiv(this.addr,e)}function $1(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||lh,r[a])}function K1(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hh,r[a])}function Q1(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||fh,r[a])}function j1(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ch,r[a])}function em(i){switch(i){case 5126:return N1;case 35664:return F1;case 35665:return O1;case 35666:return B1;case 35674:return z1;case 35675:return k1;case 35676:return V1;case 5124:case 35670:return H1;case 35667:case 35671:return G1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return q1;case 36294:return Y1;case 36295:return Z1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return j1}}var Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U1(t.type)}},Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=em(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Io=/(\w+)(\])?(\[|\.)?/g;function Tc(i,e){i.seq.push(e),i.map[e.id]=e}function tm(i,e,t){let n=i.name,s=n.length;for(Io.lastIndex=0;;){let r=Io.exec(n),a=Io.lastIndex,o=r[1],u=r[2]==="]",l=r[3];if(u&&(o=o|0),l===void 0||l==="["&&a+2===s){Tc(t,l===void 0?new Au(o,i,e):new Cu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Ru(o),Tc(t,h)),t=h}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);tm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ac(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nm=37297,im=0;function sm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function rm(i){let e=Ke.getPrimaries(Ke.workingColorSpace),t=Ke.getPrimaries(i),n;switch(e===t?n="":e===ta&&t===ea?n="LinearDisplayP3ToLinearSRGB":e===ea&&t===ta&&(n="LinearSRGBToLinearDisplayP3"),i){case bi:case Pa:return[n,"LinearTransferOETF"];case hn:case cl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Cc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+sm(i.getShaderSource(e),a)}else return s}function am(i,e){let t=rm(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function om(i,e){let t;switch(e){case If:t="Linear";break;case Lf:t="Reinhard";break;case Df:t="Cineon";break;case Uf:t="ACESFilmic";break;case Ff:t="AgX";break;case Of:t="Neutral";break;case Nf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vr=new L;function um(){Ke.getLuminanceCoefficients(Vr);let i=Vr.x.toFixed(4),e=Vr.y.toFixed(4),t=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function cm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xs(i){return i!==""}function Rc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(i){return i.replace(fm,pm)}var dm=new Map;function pm(i,e){let t=De[e];if(t===void 0){let n=dm.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pu(t)}var mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(i){return i.replace(mm,gm)}function gm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _m(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ca?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function vm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case vs:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function ym(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tl:e="ENVMAP_BLENDING_MULTIPLY";break;case Rf:e="ENVMAP_BLENDING_MIX";break;case Pf:e="ENVMAP_BLENDING_ADD";break}return e}function bm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Mm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,u=_m(t),l=vm(t),c=xm(t),h=ym(t),d=bm(t),m=lm(t),_=cm(r),y=s.createProgram(),p,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xs).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xs).join(`
`),f.length>0&&(f+=`
`)):(p=[Lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),f=[Lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?De.tonemapping_pars_fragment:"",t.toneMapping!==pi?om("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,am("linearToOutputTexel",t.outputColorSpace),um(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Pu(a),a=Rc(a,t),a=Pc(a,t),o=Pu(o),o=Rc(o,t),o=Pc(o,t),a=Ic(a),o=Ic(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=S+p+a,w=S+f+o,U=Ac(s,s.VERTEX_SHADER,b),A=Ac(s,s.FRAGMENT_SHADER,w);s.attachShader(y,U),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(M){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(U).trim(),G=s.getShaderInfoLog(A).trim(),$=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,U,A);else{let Q=Cc(s,U,"vertex"),H=Cc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+V+`
`+Q+`
`+H)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||G==="")&&(B=!1);B&&(M.diagnostics={runnable:$,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:G,prefix:f}})}s.deleteShader(U),s.deleteShader(A),D=new ms(s,y),Y=hm(s,y)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let Y;this.getAttributes=function(){return Y===void 0&&T(this),Y};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(y,nm)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=im++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=A,this}var Sm=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Sm++,this.code=e,this.usedTimes=0}};function wm(i,e,t,n,s,r,a){let o=new Js,u=new Iu,l=new Set,c=[],h=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,m=s.vertexTextures,_=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,M,V,z,G){let $=z.fog,B=G.geometry,Q=g.isMeshStandardMaterial?z.environment:null,H=(g.isMeshStandardMaterial?t:e).get(g.envMap||Q),se=H&&H.mapping===Ra?H.image.height:null,he=y[g.type];g.precision!==null&&(_=s.getMaxPrecision(g.precision),_!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",_,"instead."));let _e=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Be=_e!==void 0?_e.length:0,Fe=0;B.morphAttributes.position!==void 0&&(Fe=1),B.morphAttributes.normal!==void 0&&(Fe=2),B.morphAttributes.color!==void 0&&(Fe=3);let W,K,fe,ue;if(he){let Xt=Dn[he];W=Xt.vertexShader,K=Xt.fragmentShader}else W=g.vertexShader,K=g.fragmentShader,u.update(g),fe=u.getVertexShaderID(g),ue=u.getFragmentShaderID(g);let Ee=i.getRenderTarget(),Me=G.isInstancedMesh===!0,ze=G.isBatchedMesh===!0,qe=!!g.map,Oe=!!g.matcap,C=!!H,tn=!!g.aoMap,Ve=!!g.lightMap,We=!!g.bumpMap,Te=!!g.normalMap,st=!!g.displacementMap,Pe=!!g.emissiveMap,E=!!g.metalnessMap,v=!!g.roughnessMap,N=g.anisotropy>0,q=g.clearcoat>0,J=g.dispersion>0,X=g.iridescence>0,xe=g.sheen>0,re=g.transmission>0,de=N&&!!g.anisotropyMap,Xe=q&&!!g.clearcoatMap,ee=q&&!!g.clearcoatNormalMap,pe=q&&!!g.clearcoatRoughnessMap,Ae=X&&!!g.iridescenceMap,Ce=X&&!!g.iridescenceThicknessMap,me=xe&&!!g.sheenColorMap,He=xe&&!!g.sheenRoughnessMap,Le=!!g.specularMap,it=!!g.specularColorMap,R=!!g.specularIntensityMap,le=re&&!!g.transmissionMap,k=re&&!!g.thicknessMap,Z=!!g.gradientMap,ae=!!g.alphaMap,ce=g.alphaTest>0,Ge=!!g.alphaHash,pt=!!g.extensions,Wt=pi;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let Ye={shaderID:he,shaderType:g.type,shaderName:g.name,vertexShader:W,fragmentShader:K,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:ue,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:_,batching:ze,batchingColor:ze&&G._colorsTexture!==null,instancing:Me,instancingColor:Me&&G.instanceColor!==null,instancingMorph:Me&&G.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:bi,alphaToCoverage:!!g.alphaToCoverage,map:qe,matcap:Oe,envMap:C,envMapMode:C&&H.mapping,envMapCubeUVHeight:se,aoMap:tn,lightMap:Ve,bumpMap:We,normalMap:Te,displacementMap:m&&st,emissiveMap:Pe,normalMapObjectSpace:Te&&g.normalMapType===Vf,normalMapTangentSpace:Te&&g.normalMapType===ll,metalnessMap:E,roughnessMap:v,anisotropy:N,anisotropyMap:de,clearcoat:q,clearcoatMap:Xe,clearcoatNormalMap:ee,clearcoatRoughnessMap:pe,dispersion:J,iridescence:X,iridescenceMap:Ae,iridescenceThicknessMap:Ce,sheen:xe,sheenColorMap:me,sheenRoughnessMap:He,specularMap:Le,specularColorMap:it,specularIntensityMap:R,transmission:re,transmissionMap:le,thicknessMap:k,gradientMap:Z,opaque:g.transparent===!1&&g.blending===fs&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ge,combine:g.combine,mapUv:qe&&p(g.map.channel),aoMapUv:tn&&p(g.aoMap.channel),lightMapUv:Ve&&p(g.lightMap.channel),bumpMapUv:We&&p(g.bumpMap.channel),normalMapUv:Te&&p(g.normalMap.channel),displacementMapUv:st&&p(g.displacementMap.channel),emissiveMapUv:Pe&&p(g.emissiveMap.channel),metalnessMapUv:E&&p(g.metalnessMap.channel),roughnessMapUv:v&&p(g.roughnessMap.channel),anisotropyMapUv:de&&p(g.anisotropyMap.channel),clearcoatMapUv:Xe&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:ee&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:He&&p(g.sheenRoughnessMap.channel),specularMapUv:Le&&p(g.specularMap.channel),specularColorMapUv:it&&p(g.specularColorMap.channel),specularIntensityMapUv:R&&p(g.specularIntensityMap.channel),transmissionMapUv:le&&p(g.transmissionMap.channel),thicknessMapUv:k&&p(g.thicknessMap.channel),alphaMapUv:ae&&p(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Te||N),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(qe||ae),fog:!!$,useFog:g.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:qe&&g.map.isVideoTexture===!0&&Ke.getTransfer(g.map.colorSpace)===at,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===Jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:pt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&g.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function S(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let V in g.defines)M.push(V),M.push(g.defines[V]);return g.isRawShaderMaterial===!1&&(b(M,g),w(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function b(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapCubeUVHeight),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.morphAttributeCount),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function w(g,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),g.push(o.mask)}function U(g){let M=y[g.type],V;if(M){let z=Dn[M];V=pd.clone(z.uniforms)}else V=g.uniforms;return V}function A(g,M){let V;for(let z=0,G=c.length;z<G;z++){let $=c[z];if($.cacheKey===M){V=$,++V.usedTimes;break}}return V===void 0&&(V=new Mm(i,M,g,r),c.push(V)),V}function T(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),g.destroy()}}function D(g){u.remove(g)}function Y(){u.dispose()}return{getParameters:f,getProgramCacheKey:S,getUniforms:U,acquireProgram:A,releaseProgram:T,releaseShaderCache:D,programs:c,dispose:Y}}function Em(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,m,_,y,p){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:_,renderOrder:h.renderOrder,z:y,group:p},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=y,f.group=p),e++,f}function o(h,d,m,_,y,p){let f=a(h,d,m,_,y,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function u(h,d,m,_,y,p){let f=a(h,d,m,_,y,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||Tm),n.length>1&&n.sort(d||Dc),s.length>1&&s.sort(d||Dc)}function c(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:u,finish:c,sort:l}}function Am(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uc,i.set(n,[a])):s>=r.length?(a=new Uc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Re};break;case"SpotLight":t={position:new L,direction:new L,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Rm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pm=0;function Im(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lm(i){let e=new Cm,t=Rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new tt,a=new tt;function o(l){let c=0,h=0,d=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let m=0,_=0,y=0,p=0,f=0,S=0,b=0,w=0,U=0,A=0,T=0;l.sort(Im);for(let Y=0,g=l.length;Y<g;Y++){let M=l[Y],V=M.color,z=M.intensity,G=M.distance,$=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)c+=V.r*z,h+=V.g*z,d+=V.b*z;else if(M.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(M.sh.coefficients[B],z);T++}else if(M.isDirectionalLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let Q=M.shadow,H=t.get(M);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=M.shadow.matrix,S++}n.directional[m]=B,m++}else if(M.isSpotLight){let B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(V).multiplyScalar(z),B.distance=G,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,n.spot[y]=B;let Q=M.shadow;if(M.map&&(n.spotLightMap[U]=M.map,U++,Q.updateMatrices(M),M.castShadow&&A++),n.spotLightMatrix[y]=Q.matrix,M.castShadow){let H=t.get(M);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=$,w++}y++}else if(M.isRectAreaLight){let B=e.get(M);B.color.copy(V).multiplyScalar(z),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=B,p++}else if(M.isPointLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let Q=M.shadow,H=t.get(M);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=M.shadow.matrix,b++}n.point[_]=B,_++}else if(M.isHemisphereLight){let B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(z),B.groundColor.copy(M.groundColor).multiplyScalar(z),n.hemi[f]=B,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==y||D.rectAreaLength!==p||D.hemiLength!==f||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==w||D.numSpotMaps!==U||D.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=p,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=w+U-A,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,D.directionalLength=m,D.pointLength=_,D.spotLength=y,D.rectAreaLength=p,D.hemiLength=f,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=w,D.numSpotMaps=U,D.numLightProbes=T,n.version=Pm++)}function u(l,c){let h=0,d=0,m=0,_=0,y=0,p=c.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let b=l[f];if(b.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(b.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),y++}}}return{setup:o,setupView:u,state:n}}function Nc(i){let e=new Lm(i),t=[],n=[];function s(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function u(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:a}}function Dm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nc(i),e.set(s,[o])):r>=a.length?(o=new Nc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Du=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uu=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nm=`uniform sampler2D shadow_pass;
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
}`;function Fm(i,e,t){let n=new $s,s=new ke,r=new ke,a=new et,o=new Du({depthPacking:kf}),u=new Uu,l={},c=t.maxTextureSize,h={[mi]:Jt,[Jt]:mi,[on]:on},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Um,fragmentShader:Nm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new fn;_.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let f=this.type;this.render=function(A,T,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let Y=i.getRenderTarget(),g=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),V=i.state;V.setBlending(di),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=f!==qn&&this.type===qn,G=f===qn&&this.type!==qn;for(let $=0,B=A.length;$<B;$++){let Q=A[$],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let se=H.getFrameExtents();if(s.multiply(se),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/se.x),s.x=r.x*se.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/se.y),s.y=r.y*se.y,H.mapSize.y=r.y)),H.map===null||z===!0||G===!0){let _e=this.type!==qn?{minFilter:Zt,magFilter:Zt}:{};H.map!==null&&H.map.dispose(),H.map=new Jn(s.x,s.y,_e),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let he=H.getViewportCount();for(let _e=0;_e<he;_e++){let Be=H.getViewport(_e);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),V.viewport(a),H.updateMatrices(Q,_e),n=H.getFrustum(),w(T,D,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===qn&&S(H,D),H.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(Y,g,M)};function S(A,T){let D=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,D,d,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,D,m,y,null)}function b(A,T,D,Y){let g=null,M=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(M!==void 0)g=M;else if(g=D.isPointLight===!0?u:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let V=g.uuid,z=T.uuid,G=l[V];G===void 0&&(G={},l[V]=G);let $=G[z];$===void 0&&($=g.clone(),G[z]=$,T.addEventListener("dispose",U)),g=$}if(g.visible=T.visible,g.wireframe=T.wireframe,Y===qn?g.side=T.shadowSide!==null?T.shadowSide:T.side:g.side=T.shadowSide!==null?T.shadowSide:h[T.side],g.alphaMap=T.alphaMap,g.alphaTest=T.alphaTest,g.map=T.map,g.clipShadows=T.clipShadows,g.clippingPlanes=T.clippingPlanes,g.clipIntersection=T.clipIntersection,g.displacementMap=T.displacementMap,g.displacementScale=T.displacementScale,g.displacementBias=T.displacementBias,g.wireframeLinewidth=T.wireframeLinewidth,g.linewidth=T.linewidth,D.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let V=i.properties.get(g);V.light=D}return g}function w(A,T,D,Y,g){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&g===qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let z=e.update(A),G=A.material;if(Array.isArray(G)){let $=z.groups;for(let B=0,Q=$.length;B<Q;B++){let H=$[B],se=G[H.materialIndex];if(se&&se.visible){let he=b(A,se,Y,g);A.onBeforeShadow(i,A,T,D,z,he,H),i.renderBufferDirect(D,null,z,he,A,H),A.onAfterShadow(i,A,T,D,z,he,H)}}}else if(G.visible){let $=b(A,G,Y,g);A.onBeforeShadow(i,A,T,D,z,$,null),i.renderBufferDirect(D,null,z,$,A,null),A.onAfterShadow(i,A,T,D,z,$,null)}}let V=A.children;for(let z=0,G=V.length;z<G;z++)w(V[z],T,D,Y,g)}function U(A){A.target.removeEventListener("dispose",U);for(let D in l){let Y=l[D],g=A.target.uuid;g in Y&&(Y[g].dispose(),delete Y[g])}}}var Om={[Oo]:Bo,[zo]:Ho,[ko]:Go,[gs]:Vo,[Bo]:Oo,[Ho]:zo,[Go]:ko,[Vo]:gs};function Bm(i){function e(){let R=!1,le=new et,k=null,Z=new et(0,0,0,0);return{setMask:function(ae){k!==ae&&!R&&(i.colorMask(ae,ae,ae,ae),k=ae)},setLocked:function(ae){R=ae},setClear:function(ae,ce,Ge,pt,Wt){Wt===!0&&(ae*=pt,ce*=pt,Ge*=pt),le.set(ae,ce,Ge,pt),Z.equals(le)===!1&&(i.clearColor(ae,ce,Ge,pt),Z.copy(le))},reset:function(){R=!1,k=null,Z.set(-1,0,0,0)}}}function t(){let R=!1,le=!1,k=null,Z=null,ae=null;return{setReversed:function(ce){le=ce},setTest:function(ce){ce?fe(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ce){k!==ce&&!R&&(i.depthMask(ce),k=ce)},setFunc:function(ce){if(le&&(ce=Om[ce]),Z!==ce){switch(ce){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ce}},setLocked:function(ce){R=ce},setClear:function(ce){ae!==ce&&(i.clearDepth(ce),ae=ce)},reset:function(){R=!1,k=null,Z=null,ae=null}}}function n(){let R=!1,le=null,k=null,Z=null,ae=null,ce=null,Ge=null,pt=null,Wt=null;return{setTest:function(Ye){R||(Ye?fe(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ye){le!==Ye&&!R&&(i.stencilMask(Ye),le=Ye)},setFunc:function(Ye,Xt,kn){(k!==Ye||Z!==Xt||ae!==kn)&&(i.stencilFunc(Ye,Xt,kn),k=Ye,Z=Xt,ae=kn)},setOp:function(Ye,Xt,kn){(ce!==Ye||Ge!==Xt||pt!==kn)&&(i.stencilOp(Ye,Xt,kn),ce=Ye,Ge=Xt,pt=kn)},setLocked:function(Ye){R=Ye},setClear:function(Ye){Wt!==Ye&&(i.clearStencil(Ye),Wt=Ye)},reset:function(){R=!1,le=null,k=null,Z=null,ae=null,ce=null,Ge=null,pt=null,Wt=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,u=new WeakMap,l={},c={},h=new WeakMap,d=[],m=null,_=!1,y=null,p=null,f=null,S=null,b=null,w=null,U=null,A=new Re(0,0,0),T=0,D=!1,Y=null,g=null,M=null,V=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,B=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=B>=1):Q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=B>=2);let H=null,se={},he=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Be=new et().fromArray(he),Fe=new et().fromArray(_e);function W(R,le,k,Z){let ae=new Uint8Array(4),ce=i.createTexture();i.bindTexture(R,ce),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<k;Ge++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(le+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ce}let K={};K[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),r.setFunc(gs),Ve(!1),We(Vl),fe(i.CULL_FACE),C(di);function fe(R){l[R]!==!0&&(i.enable(R),l[R]=!0)}function ue(R){l[R]!==!1&&(i.disable(R),l[R]=!1)}function Ee(R,le){return c[R]!==le?(i.bindFramebuffer(R,le),c[R]=le,R===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=le),R===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Me(R,le){let k=d,Z=!1;if(R){k=h.get(le),k===void 0&&(k=[],h.set(le,k));let ae=R.textures;if(k.length!==ae.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ge=ae.length;ce<Ge;ce++)k[ce]=i.COLOR_ATTACHMENT0+ce;k.length=ae.length,Z=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Z=!0);Z&&i.drawBuffers(k)}function ze(R){return m!==R?(i.useProgram(R),m=R,!0):!1}let qe={[Ui]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};qe[pf]=i.MIN,qe[mf]=i.MAX;let Oe={[gf]:i.ZERO,[_f]:i.ONE,[vf]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[yf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function C(R,le,k,Z,ae,ce,Ge,pt,Wt,Ye){if(R===di){_===!0&&(ue(i.BLEND),_=!1);return}if(_===!1&&(fe(i.BLEND),_=!0),R!==hf){if(R!==y||Ye!==D){if((p!==Ui||b!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,b=Ui),Ye)switch(R){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}f=null,S=null,w=null,U=null,A.set(0,0,0),T=0,y=R,D=Ye}return}ae=ae||le,ce=ce||k,Ge=Ge||Z,(le!==p||ae!==b)&&(i.blendEquationSeparate(qe[le],qe[ae]),p=le,b=ae),(k!==f||Z!==S||ce!==w||Ge!==U)&&(i.blendFuncSeparate(Oe[k],Oe[Z],Oe[ce],Oe[Ge]),f=k,S=Z,w=ce,U=Ge),(pt.equals(A)===!1||Wt!==T)&&(i.blendColor(pt.r,pt.g,pt.b,Wt),A.copy(pt),T=Wt),y=R,D=!1}function tn(R,le){R.side===on?ue(i.CULL_FACE):fe(i.CULL_FACE);let k=R.side===Jt;le&&(k=!k),Ve(k),R.blending===fs&&R.transparent===!1?C(di):C(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),s.setMask(R.colorWrite);let Z=R.stencilWrite;a.setTest(Z),Z&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),st(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(R){Y!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),Y=R)}function We(R){R!==uf?(fe(i.CULL_FACE),R!==g&&(R===Vl?i.cullFace(i.BACK):R===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),g=R}function Te(R){R!==M&&($&&i.lineWidth(R),M=R)}function st(R,le,k){R?(fe(i.POLYGON_OFFSET_FILL),(V!==le||z!==k)&&(i.polygonOffset(le,k),V=le,z=k)):ue(i.POLYGON_OFFSET_FILL)}function Pe(R){R?fe(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function E(R){R===void 0&&(R=i.TEXTURE0+G-1),H!==R&&(i.activeTexture(R),H=R)}function v(R,le,k){k===void 0&&(H===null?k=i.TEXTURE0+G-1:k=H);let Z=se[k];Z===void 0&&(Z={type:void 0,texture:void 0},se[k]=Z),(Z.type!==R||Z.texture!==le)&&(H!==k&&(i.activeTexture(k),H=k),i.bindTexture(R,le||K[R]),Z.type=R,Z.texture=le)}function N(){let R=se[H];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ce(R){Be.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Be.copy(R))}function me(R){Fe.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Fe.copy(R))}function He(R,le){let k=u.get(le);k===void 0&&(k=new WeakMap,u.set(le,k));let Z=k.get(R);Z===void 0&&(Z=i.getUniformBlockIndex(le,R.name),k.set(R,Z))}function Le(R,le){let Z=u.get(le).get(R);o.get(le)!==Z&&(i.uniformBlockBinding(le,Z,R.__bindingPointIndex),o.set(le,Z))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},H=null,se={},c={},h=new WeakMap,d=[],m=null,_=!1,y=null,p=null,f=null,S=null,b=null,w=null,U=null,A=new Re(0,0,0),T=0,D=!1,Y=null,g=null,M=null,V=null,z=null,Be.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:fe,disable:ue,bindFramebuffer:Ee,drawBuffers:Me,useProgram:ze,setBlending:C,setMaterial:tn,setFlipSided:Ve,setCullFace:We,setLineWidth:Te,setPolygonOffset:st,setScissorTest:Pe,activeTexture:E,bindTexture:v,unbindTexture:N,compressedTexImage2D:q,compressedTexImage3D:J,texImage2D:pe,texImage3D:Ae,updateUBOMapping:He,uniformBlockBinding:Le,texStorage2D:Xe,texStorage3D:ee,texSubImage2D:X,texSubImage3D:xe,compressedTexSubImage2D:re,compressedTexSubImage3D:de,scissor:Ce,viewport:me,reset:it}}function Fc(i,e,t,n){let s=zm(n);switch(t){case Qc:return i*e;case eh:return i*e;case th:return i*e*2;case rl:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case nh:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case Zo:case $o:return Math.max(i,8)*Math.max(e,8)/2;case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $r:case mu:case gu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ih:case _u:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case Zn:case Jc:return{byteLength:1,components:1};case Ys:case $c:case tr:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case zi:case nl:case Un:return{byteLength:4,components:1};case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function km(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,c=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,v){return m?new OffscreenCanvas(E,v):ia("canvas")}function y(E,v,N){let q=1,J=Pe(E);if((J.width>N||J.height>N)&&(q=N/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(q*J.width),xe=Math.floor(q*J.height);h===void 0&&(h=_(X,xe));let re=v?_(X,xe):h;return re.width=X,re.height=xe,re.getContext("2d").drawImage(E,0,0,X,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+xe+")."),re}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function p(E){return E.generateMipmaps&&E.minFilter!==Zt&&E.minFilter!==wn}function f(E){i.generateMipmap(E)}function S(E,v,N,q,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=v;if(v===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),v===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),v===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),v===i.RGBA){let xe=J?jr:Ke.getTransfer(q);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=xe===at?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(E,v){let N;return E?v===null||v===zi||v===xs?N=i.DEPTH24_STENCIL8:v===Un?N=i.DEPTH32F_STENCIL8:v===Ys&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zi||v===xs?N=i.DEPTH_COMPONENT24:v===Un?N=i.DEPTH_COMPONENT32F:v===Ys&&(N=i.DEPTH_COMPONENT16),N}function w(E,v){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==wn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function U(E){let v=E.target;v.removeEventListener("dispose",U),T(v),v.isVideoTexture&&c.delete(v)}function A(E){let v=E.target;v.removeEventListener("dispose",A),Y(v)}function T(E){let v=n.get(E);if(v.__webglInit===void 0)return;let N=E.source,q=d.get(N);if(q){let J=q[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&D(E),Object.keys(q).length===0&&d.delete(N)}n.remove(E)}function D(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let N=E.source,q=d.get(N);delete q[v.__cacheKey],a.memory.textures--}function Y(E){let v=n.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let J=0;J<v.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(v.__webglFramebuffer[q][J]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let N=E.textures;for(let q=0,J=N.length;q<J;q++){let X=n.get(N[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(N[q])}n.remove(E)}let g=0;function M(){g=0}function V(){let E=g;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),g+=1,E}function z(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function G(E,v){let N=n.get(E);if(E.isVideoTexture&&Te(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){let q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(N,E,v);return}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function $(E,v){let N=n.get(E);if(E.version>0&&N.__version!==E.version){Fe(N,E,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function B(E,v){let N=n.get(E);if(E.version>0&&N.__version!==E.version){Fe(N,E,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function Q(E,v){let N=n.get(E);if(E.version>0&&N.__version!==E.version){W(N,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let H={[qo]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},se={[Zt]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},he={[Hf]:i.NEVER,[Zf]:i.ALWAYS,[Gf]:i.LESS,[sh]:i.LEQUAL,[Wf]:i.EQUAL,[Yf]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function _e(E,v){if(v.type===Un&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===wn||v.magFilter===eo||v.magFilter===br||v.magFilter===Bi||v.minFilter===wn||v.minFilter===eo||v.minFilter===br||v.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,H[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,H[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,H[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,se[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,se[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Zt||v.minFilter!==br&&v.minFilter!==Bi||v.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Be(E,v){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U));let q=v.source,J=d.get(q);J===void 0&&(J={},d.set(q,J));let X=z(v);if(X!==E.__cacheKey){J[X]===void 0&&(J[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),J[X].usedTimes++;let xe=J[E.__cacheKey];xe!==void 0&&(J[E.__cacheKey].usedTimes--,xe.usedTimes===0&&D(v)),E.__cacheKey=X,E.__webglTexture=J[X].texture}return N}function Fe(E,v,N){let q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=i.TEXTURE_3D);let J=Be(E,v),X=v.source;t.bindTexture(q,E.__webglTexture,i.TEXTURE0+N);let xe=n.get(X);if(X.version!==xe.__version||J===!0){t.activeTexture(i.TEXTURE0+N);let re=Ke.getPrimaries(Ke.workingColorSpace),de=v.colorSpace===fi?null:Ke.getPrimaries(v.colorSpace),Xe=v.colorSpace===fi||re===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ee=y(v.image,!1,s.maxTextureSize);ee=st(v,ee);let pe=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),Ce=S(v.internalFormat,pe,Ae,v.colorSpace,v.isVideoTexture);_e(q,v);let me,He=v.mipmaps,Le=v.isVideoTexture!==!0,it=xe.__version===void 0||J===!0,R=X.dataReady,le=w(v,ee);if(v.isDepthTexture)Ce=b(v.format===ys,v.type),it&&(Le?t.texStorage2D(i.TEXTURE_2D,1,Ce,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ee.width,ee.height,0,pe,Ae,null));else if(v.isDataTexture)if(He.length>0){Le&&it&&t.texStorage2D(i.TEXTURE_2D,le,Ce,He[0].width,He[0].height);for(let k=0,Z=He.length;k<Z;k++)me=He[k],Le?R&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,k,Ce,me.width,me.height,0,pe,Ae,me.data);v.generateMipmaps=!1}else Le?(it&&t.texStorage2D(i.TEXTURE_2D,le,Ce,ee.width,ee.height),R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,ee.width,ee.height,0,pe,Ae,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Le&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ce,He[0].width,He[0].height,ee.depth);for(let k=0,Z=He.length;k<Z;k++)if(me=He[k],v.format!==En)if(pe!==null)if(Le){if(R)if(v.layerUpdates.size>0){let ae=Fc(me.width,me.height,v.format,v.type);for(let ce of v.layerUpdates){let Ge=me.data.subarray(ce*ae/me.data.BYTES_PER_ELEMENT,(ce+1)*ae/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,ce,me.width,me.height,1,pe,Ge,0,0)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,me.width,me.height,ee.depth,pe,me.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Ce,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?R&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,k,Ce,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{Le&&it&&t.texStorage2D(i.TEXTURE_2D,le,Ce,He[0].width,He[0].height);for(let k=0,Z=He.length;k<Z;k++)me=He[k],v.format!==En?pe!==null?Le?R&&t.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,k,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?R&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,k,Ce,me.width,me.height,0,pe,Ae,me.data)}else if(v.isDataArrayTexture)if(Le){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ce,ee.width,ee.height,ee.depth),R)if(v.layerUpdates.size>0){let k=Fc(ee.width,ee.height,v.format,v.type);for(let Z of v.layerUpdates){let ae=ee.data.subarray(Z*k/ee.data.BYTES_PER_ELEMENT,(Z+1)*k/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,pe,Ae,ae)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(v.isData3DTexture)Le?(it&&t.texStorage3D(i.TEXTURE_3D,le,Ce,ee.width,ee.height,ee.depth),R&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(v.isFramebufferTexture){if(it)if(Le)t.texStorage2D(i.TEXTURE_2D,le,Ce,ee.width,ee.height);else{let k=ee.width,Z=ee.height;for(let ae=0;ae<le;ae++)t.texImage2D(i.TEXTURE_2D,ae,Ce,k,Z,0,pe,Ae,null),k>>=1,Z>>=1}}else if(He.length>0){if(Le&&it){let k=Pe(He[0]);t.texStorage2D(i.TEXTURE_2D,le,Ce,k.width,k.height)}for(let k=0,Z=He.length;k<Z;k++)me=He[k],Le?R&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,pe,Ae,me):t.texImage2D(i.TEXTURE_2D,k,Ce,pe,Ae,me);v.generateMipmaps=!1}else if(Le){if(it){let k=Pe(ee);t.texStorage2D(i.TEXTURE_2D,le,Ce,k.width,k.height)}R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ce,pe,Ae,ee);p(v)&&f(q),xe.__version=X.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function W(E,v,N){if(v.image.length!==6)return;let q=Be(E,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let X=n.get(J);if(J.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+N);let xe=Ke.getPrimaries(Ke.workingColorSpace),re=v.colorSpace===fi?null:Ke.getPrimaries(v.colorSpace),de=v.colorSpace===fi||xe===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Xe=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!Xe&&!ee?pe[Z]=y(v.image[Z],!0,s.maxCubemapSize):pe[Z]=ee?v.image[Z].image:v.image[Z],pe[Z]=st(v,pe[Z]);let Ae=pe[0],Ce=r.convert(v.format,v.colorSpace),me=r.convert(v.type),He=S(v.internalFormat,Ce,me,v.colorSpace),Le=v.isVideoTexture!==!0,it=X.__version===void 0||q===!0,R=J.dataReady,le=w(v,Ae);_e(i.TEXTURE_CUBE_MAP,v);let k;if(Xe){Le&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,He,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){k=pe[Z].mipmaps;for(let ae=0;ae<k.length;ae++){let ce=k[ae];v.format!==En?Ce!==null?Le?R&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,0,0,ce.width,ce.height,Ce,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,He,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,0,0,ce.width,ce.height,Ce,me,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae,He,ce.width,ce.height,0,Ce,me,ce.data)}}}else{if(k=v.mipmaps,Le&&it){k.length>0&&le++;let Z=Pe(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,He,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){Le?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Ce,me,pe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,pe[Z].width,pe[Z].height,0,Ce,me,pe[Z].data);for(let ae=0;ae<k.length;ae++){let Ge=k[ae].image[Z].image;Le?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,0,0,Ge.width,Ge.height,Ce,me,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,He,Ge.width,Ge.height,0,Ce,me,Ge.data)}}else{Le?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ce,me,pe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,Ce,me,pe[Z]);for(let ae=0;ae<k.length;ae++){let ce=k[ae];Le?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,0,0,Ce,me,ce.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ae+1,He,Ce,me,ce.image[Z])}}}p(v)&&f(i.TEXTURE_CUBE_MAP),X.__version=J.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function K(E,v,N,q,J,X){let xe=r.convert(N.format,N.colorSpace),re=r.convert(N.type),de=S(N.internalFormat,xe,re,N.colorSpace);if(!n.get(v).__hasExternalTextures){let ee=Math.max(1,v.width>>X),pe=Math.max(1,v.height>>X);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,X,de,ee,pe,v.depth,0,xe,re,null):t.texImage2D(J,X,de,ee,pe,0,xe,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),We(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,n.get(N).__webglTexture,0,Ve(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,n.get(N).__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(E,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let q=v.depthTexture,J=q&&q.isDepthTexture?q.type:null,X=b(v.stencilBuffer,J),xe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Ve(v);We(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,X,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,E)}else{let q=v.textures;for(let J=0;J<q.length;J++){let X=q[J],xe=r.convert(X.format,X.colorSpace),re=r.convert(X.type),de=S(X.internalFormat,xe,re,X.colorSpace),Xe=Ve(v);N&&We(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,de,v.width,v.height):We(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let q=n.get(v.depthTexture).__webglTexture,J=Ve(v);if(v.depthTexture.format===ds)We(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(v.depthTexture.format===ys)We(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ee(E){let v=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=q}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");ue(v.__webglFramebuffer,E)}else if(N){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=i.createRenderbuffer(),fe(v.__webglDepthbuffer[q],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),fe(v.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(E,v,N){let q=n.get(E);v!==void 0&&K(q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ee(E)}function ze(E){let v=E.texture,N=n.get(E),q=n.get(v);E.addEventListener("dispose",A);let J=E.textures,X=E.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=v.version,a.memory.textures++),X){N.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[re]=[];for(let de=0;de<v.mipmaps.length;de++)N.__webglFramebuffer[re][de]=i.createFramebuffer()}else N.__webglFramebuffer[re]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)N.__webglFramebuffer[re]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(xe)for(let re=0,de=J.length;re<de;re++){let Xe=n.get(J[re]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&We(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let re=0;re<J.length;re++){let de=J[re];N.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[re]);let Xe=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),pe=S(de.internalFormat,Xe,ee,de.colorSpace,E.isXRRenderTarget===!0),Ae=Ve(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,N.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),_e(i.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)K(N.__webglFramebuffer[re][de],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,de);else K(N.__webglFramebuffer[re],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);p(v)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let re=0,de=J.length;re<de;re++){let Xe=J[re],ee=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),_e(i.TEXTURE_2D,Xe),K(N.__webglFramebuffer,E,Xe,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),p(Xe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,q.__webglTexture),_e(re,v),v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)K(N.__webglFramebuffer[de],E,v,i.COLOR_ATTACHMENT0,re,de);else K(N.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,re,0);p(v)&&f(re),t.unbindTexture()}E.depthBuffer&&Ee(E)}function qe(E){let v=E.textures;for(let N=0,q=v.length;N<q;N++){let J=v[N];if(p(J)){let X=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,xe=n.get(J).__webglTexture;t.bindTexture(X,xe),f(X),t.unbindTexture()}}}let Oe=[],C=[];function tn(E){if(E.samples>0){if(We(E)===!1){let v=E.textures,N=E.width,q=E.height,J=i.COLOR_BUFFER_BIT,X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(E),re=v.length>1;if(re)for(let de=0;de<v.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let de=0;de<v.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);let Xe=n.get(v[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,N,q,0,0,N,q,J,i.NEAREST),u===!0&&(Oe.length=0,C.length=0,Oe.push(i.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Oe.push(X),C.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let de=0;de<v.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);let Xe=n.get(v[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&u){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ve(E){return Math.min(s.maxSamples,E.samples)}function We(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(E){let v=a.render.frame;c.get(E)!==v&&(c.set(E,v),E.update())}function st(E,v){let N=E.colorSpace,q=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==bi&&N!==fi&&(Ke.getTransfer(N)===at?(q!==En||J!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function Pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=M,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=B,this.setTextureCube=Q,this.rebindTextures=Me,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=K,this.useMultisampledRTT=We}function Vm(i,e){function t(n,s=fi){let r,a=Ke.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.BYTE;if(n===$c)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===tr)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===En)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===th)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===qr||n===Yr||n===Zr||n===Jr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===jo||n===eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===jo)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===uu||n===lu||n===cu||n===hu||n===fu||n===du||n===pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===iu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===su)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ru)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===au)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ou)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===du)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$r||n===mu||n===gu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$r)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===_u||n===vu||n===xu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Nu=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},hs=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),f=this._getHandJoint(l,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wm=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:Gm,fragmentShader:Wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,l=null,c=null,h=null,d=null,m=null,_=null,y=new Fu,p=t.getContextAttributes(),f=null,S=null,b=[],w=[],U=new ke,A=null,T=new Nt;T.layers.enable(1),T.viewport=new et;let D=new Nt;D.layers.enable(2),D.viewport=new et;let Y=[T,D],g=new Nu;g.layers.enable(1),g.layers.enable(2);let M=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=b[W];return K===void 0&&(K=new qs,b[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=b[W];return K===void 0&&(K=new qs,b[W]=K),K.getGripSpace()},this.getHand=function(W){let K=b[W];return K===void 0&&(K=new qs,b[W]=K),K.getHandSpace()};function z(W){let K=w.indexOf(W.inputSource);if(K===-1)return;let fe=b[K];fe!==void 0&&(fe.update(W.inputSource,W.frame,l||a),fe.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let W=0;W<b.length;W++){let K=w[W];K!==null&&(w[W]=null,b[W].disconnect(K))}M=null,V=null,y.reset(),e.setRenderTarget(f),m=null,d=null,h=null,s=null,S=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Jn(m.framebufferWidth,m.framebufferHeight,{format:En,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,fe=null,ue=null;p.depth&&(ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?ys:ds,fe=p.stencil?xs:zi);let Ee={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Jn(d.textureWidth,d.textureHeight,{format:En,type:Zn,depthTexture:new fa(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),l=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function $(W){for(let K=0;K<W.removed.length;K++){let fe=W.removed[K],ue=w.indexOf(fe);ue>=0&&(w[ue]=null,b[ue].disconnect(fe))}for(let K=0;K<W.added.length;K++){let fe=W.added[K],ue=w.indexOf(fe);if(ue===-1){for(let Me=0;Me<b.length;Me++)if(Me>=w.length){w.push(fe),ue=Me;break}else if(w[Me]===null){w[Me]=fe,ue=Me;break}if(ue===-1)break}let Ee=b[ue];Ee&&Ee.connect(fe)}}let B=new L,Q=new L;function H(W,K,fe){B.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(fe.matrixWorld);let ue=B.distanceTo(Q),Ee=K.projectionMatrix.elements,Me=fe.projectionMatrix.elements,ze=Ee[14]/(Ee[10]-1),qe=Ee[14]/(Ee[10]+1),Oe=(Ee[9]+1)/Ee[5],C=(Ee[9]-1)/Ee[5],tn=(Ee[8]-1)/Ee[0],Ve=(Me[8]+1)/Me[0],We=ze*tn,Te=ze*Ve,st=ue/(-tn+Ve),Pe=st*-tn;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Pe),W.translateZ(st),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ee[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let E=ze+st,v=qe+st,N=We-Pe,q=Te+(ue-Pe),J=Oe*qe/v*E,X=C*qe/v*E;W.projectionMatrix.makePerspective(N,q,J,X,E,v),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function se(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,fe=W.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),g.near=D.near=T.near=K,g.far=D.far=T.far=fe,(M!==g.near||V!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),M=g.near,V=g.far);let ue=W.parent,Ee=g.cameras;se(g,ue);for(let Me=0;Me<Ee.length;Me++)se(Ee[Me],ue);Ee.length===2?H(g,T,D):g.projectionMatrix.copy(T.projectionMatrix),he(W,g,ue)};function he(W,K,fe){fe===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(fe.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=bu*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&m===null))return u},this.setFoveation=function(W){u=W,d!==null&&(d.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(g)};let _e=null;function Be(W,K){if(c=K.getViewerPose(l||a),_=K,c!==null){let fe=c.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ue=!1;fe.length!==g.cameras.length&&(g.cameras.length=0,ue=!0);for(let Me=0;Me<fe.length;Me++){let ze=fe[Me],qe=null;if(m!==null)qe=m.getViewport(ze);else{let C=h.getViewSubImage(d,ze);qe=C.viewport,Me===0&&(e.setRenderTargetTextures(S,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(S))}let Oe=Y[Me];Oe===void 0&&(Oe=new Nt,Oe.layers.enable(Me),Oe.viewport=new et,Y[Me]=Oe),Oe.matrix.fromArray(ze.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ze.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(qe.x,qe.y,qe.width,qe.height),Me===0&&(g.matrix.copy(Oe.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),ue===!0&&g.cameras.push(Oe)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let Me=h.getDepthInformation(fe[0]);Me&&Me.isValid&&Me.texture&&y.init(e,Me,s.renderState)}}for(let fe=0;fe<b.length;fe++){let ue=w[fe],Ee=b[fe];ue!==null&&Ee!==void 0&&Ee.update(ue,K,l||a)}_e&&_e(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),_=null}let Fe=new uh;Fe.setAnimationLoop(Be),this.setAnimationLoop=function(W){_e=W},this.dispose=function(){}}},Li=new Tn,Xm=new tt;function qm(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,oh(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,b,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),c(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?u(p,f,S,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Jt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Jt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=e.get(f),b=S.envMap,w=S.envMapRotation;b&&(p.envMap.value=b,Li.copy(w),Li.x*=-1,Li.y*=-1,Li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),p.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Li)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function u(p,f,S,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ym(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,b){let w=b.program;n.uniformBlockBinding(S,w)}function l(S,b){let w=s[S.id];w===void 0&&(_(S),w=c(S),s[S.id]=w,S.addEventListener("dispose",p));let U=b.program;n.updateUBOMapping(S,U);let A=e.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function c(S){let b=h();S.__bindingPointIndex=b;let w=i.createBuffer(),U=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,U,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,w),w}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=s[S.id],w=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,T=w.length;A<T;A++){let D=Array.isArray(w[A])?w[A]:[w[A]];for(let Y=0,g=D.length;Y<g;Y++){let M=D[Y];if(m(M,A,Y,U)===!0){let V=M.__offset,z=Array.isArray(M.value)?M.value:[M.value],G=0;for(let $=0;$<z.length;$++){let B=z[$],Q=y(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,V+G,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,b,w,U){let A=S.value,T=b+"_"+w;if(U[T]===void 0)return typeof A=="number"||typeof A=="boolean"?U[T]=A:U[T]=A.clone(),!0;{let D=U[T];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return U[T]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function _(S){let b=S.uniforms,w=0,U=16;for(let T=0,D=b.length;T<D;T++){let Y=Array.isArray(b[T])?b[T]:[b[T]];for(let g=0,M=Y.length;g<M;g++){let V=Y[g],z=Array.isArray(V.value)?V.value:[V.value];for(let G=0,$=z.length;G<$;G++){let B=z[G],Q=y(B),H=w%U,se=H%Q.boundary,he=H+se;w+=se,he!==0&&U-he<Q.storage&&(w+=U-he),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=w,w+=Q.storage}}}let A=w%U;return A>0&&(w+=U-A),S.__size=w,S.__cache={},this}function y(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function p(S){let b=S.target;b.removeEventListener("dispose",p);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:u,update:l,dispose:f}}var da=class{constructor(e={}){let{canvas:t=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),_=new Int32Array(4),y=null,p=null,f=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=pi,this.toneMappingExposure=1;let b=this,w=!1,U=0,A=0,T=null,D=-1,Y=null,g=new et,M=new et,V=null,z=new Re(0),G=0,$=t.width,B=t.height,Q=1,H=null,se=null,he=new et(0,0,$,B),_e=new et(0,0,$,B),Be=!1,Fe=new $s,W=!1,K=!1,fe=new tt,ue=new tt,Ee=new L,Me=new et,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function Oe(){return T===null?Q:1}let C=n;function tn(x,P){return t.getContext(x,P)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${el}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),C===null){let P="webgl2";if(C=tn(P,x),C===null)throw tn(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ve,We,Te,st,Pe,E,v,N,q,J,X,xe,re,de,Xe,ee,pe,Ae,Ce,me,He,Le,it,R;function le(){Ve=new l1(C),Ve.init(),Le=new Vm(C,Ve),We=new i1(C,Ve,e,Le),Te=new Bm(C),We.reverseDepthBuffer&&Te.buffers.depth.setReversed(!0),st=new f1(C),Pe=new Em,E=new km(C,Ve,Te,Pe,We,Le,st),v=new r1(b),N=new u1(b),q=new xd(C),it=new t1(C,q),J=new c1(C,q,st,it),X=new p1(C,J,q,st),Ce=new d1(C,We,E),ee=new s1(Pe),xe=new wm(b,v,N,Ve,We,it,ee),re=new qm(b,Pe),de=new Am,Xe=new Dm(Ve),Ae=new e1(b,v,N,Te,X,d,u),pe=new Fm(b,X,We),R=new Ym(C,st,We,Te),me=new n1(C,Ve,st),He=new h1(C,Ve,st),st.programs=xe.programs,b.capabilities=We,b.extensions=Ve,b.properties=Pe,b.renderLists=de,b.shadowMap=pe,b.state=Te,b.info=st}le();let k=new Ou(b,C);this.xr=k,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let x=Ve.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ve.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(x){x!==void 0&&(Q=x,this.setSize($,B,!1))},this.getSize=function(x){return x.set($,B)},this.setSize=function(x,P,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,B=P,t.width=Math.floor(x*Q),t.height=Math.floor(P*Q),F===!0&&(t.style.width=x+"px",t.style.height=P+"px"),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set($*Q,B*Q).floor()},this.setDrawingBufferSize=function(x,P,F){$=x,B=P,Q=F,t.width=Math.floor(x*F),t.height=Math.floor(P*F),this.setViewport(0,0,x,P)},this.getCurrentViewport=function(x){return x.copy(g)},this.getViewport=function(x){return x.copy(he)},this.setViewport=function(x,P,F,O){x.isVector4?he.set(x.x,x.y,x.z,x.w):he.set(x,P,F,O),Te.viewport(g.copy(he).multiplyScalar(Q).round())},this.getScissor=function(x){return x.copy(_e)},this.setScissor=function(x,P,F,O){x.isVector4?_e.set(x.x,x.y,x.z,x.w):_e.set(x,P,F,O),Te.scissor(M.copy(_e).multiplyScalar(Q).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(x){Te.setScissorTest(Be=x)},this.setOpaqueSort=function(x){H=x},this.setTransparentSort=function(x){se=x},this.getClearColor=function(x){return x.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(x=!0,P=!0,F=!0){let O=0;if(x){let I=!1;if(T!==null){let te=T.texture.format;I=te===ul||te===ol||te===al}if(I){let te=T.texture.type,oe=te===Zn||te===zi||te===Ys||te===xs||te===il||te===sl,ge=Ae.getClearColor(),ve=Ae.getClearAlpha(),Se=ge.r,we=ge.g,ye=ge.b;oe?(m[0]=Se,m[1]=we,m[2]=ye,m[3]=ve,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=Se,_[1]=we,_[2]=ye,_[3]=ve,C.clearBufferiv(C.COLOR,0,_))}else O|=C.COLOR_BUFFER_BIT}P&&(O|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),F&&(O|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),de.dispose(),Xe.dispose(),Pe.dispose(),v.dispose(),N.dispose(),X.dispose(),it.dispose(),R.dispose(),xe.dispose(),k.dispose(),k.removeEventListener("sessionstart",Dl),k.removeEventListener("sessionend",Ul),Ti.stop()};function Z(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let x=st.autoReset,P=pe.enabled,F=pe.autoUpdate,O=pe.needsUpdate,I=pe.type;le(),st.autoReset=x,pe.enabled=P,pe.autoUpdate=F,pe.needsUpdate=O,pe.type=I}function ce(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ge(x){let P=x.target;P.removeEventListener("dispose",Ge),pt(P)}function pt(x){Wt(x),Pe.remove(x)}function Wt(x){let P=Pe.get(x).programs;P!==void 0&&(P.forEach(function(F){xe.releaseProgram(F)}),x.isShaderMaterial&&xe.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,F,O,I,te){P===null&&(P=ze);let oe=I.isMesh&&I.matrixWorld.determinant()<0,ge=sf(x,P,F,O,I);Te.setMaterial(O,oe);let ve=F.index,Se=1;if(O.wireframe===!0){if(ve=J.getWireframeAttribute(F),ve===void 0)return;Se=2}let we=F.drawRange,ye=F.attributes.position,Qe=we.start*Se,rt=(we.start+we.count)*Se;te!==null&&(Qe=Math.max(Qe,te.start*Se),rt=Math.min(rt,(te.start+te.count)*Se)),ve!==null?(Qe=Math.max(Qe,0),rt=Math.min(rt,ve.count)):ye!=null&&(Qe=Math.max(Qe,0),rt=Math.min(rt,ye.count));let ht=rt-Qe;if(ht<0||ht===1/0)return;it.setup(I,O,ge,F,ve);let nn,Je=me;if(ve!==null&&(nn=q.get(ve),Je=He,Je.setIndex(nn)),I.isMesh)O.wireframe===!0?(Te.setLineWidth(O.wireframeLinewidth*Oe()),Je.setMode(C.LINES)):Je.setMode(C.TRIANGLES);else if(I.isLine){let be=O.linewidth;be===void 0&&(be=1),Te.setLineWidth(be*Oe()),I.isLineSegments?Je.setMode(C.LINES):I.isLineLoop?Je.setMode(C.LINE_LOOP):Je.setMode(C.LINE_STRIP)}else I.isPoints?Je.setMode(C.POINTS):I.isSprite&&Je.setMode(C.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Je.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Je.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let be=I._multiDrawStarts,At=I._multiDrawCounts,$e=I._multiDrawCount,xn=ve?q.get(ve).bytesPerElement:1,Zi=Pe.get(O).currentProgram.getUniforms();for(let sn=0;sn<$e;sn++)Zi.setValue(C,"_gl_DrawID",sn),Je.render(be[sn]/xn,At[sn])}else if(I.isInstancedMesh)Je.renderInstances(Qe,ht,I.count);else if(F.isInstancedBufferGeometry){let be=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,At=Math.min(F.instanceCount,be);Je.renderInstances(Qe,ht,At)}else Je.render(Qe,ht)};function Ye(x,P,F){x.transparent===!0&&x.side===on&&x.forceSinglePass===!1?(x.side=Jt,x.needsUpdate=!0,yr(x,P,F),x.side=mi,x.needsUpdate=!0,yr(x,P,F),x.side=on):yr(x,P,F)}this.compile=function(x,P,F=null){F===null&&(F=x),p=Xe.get(F),p.init(P),S.push(p),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),x!==F&&x.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();let O=new Set;return x.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let te=I.material;if(te)if(Array.isArray(te))for(let oe=0;oe<te.length;oe++){let ge=te[oe];Ye(ge,F,I),O.add(ge)}else Ye(te,F,I),O.add(te)}),S.pop(),p=null,O},this.compileAsync=function(x,P,F=null){let O=this.compile(x,P,F);return new Promise(I=>{function te(){if(O.forEach(function(oe){Pe.get(oe).currentProgram.isReady()&&O.delete(oe)}),O.size===0){I(x);return}setTimeout(te,10)}Ve.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Xt=null;function kn(x){Xt&&Xt(x)}function Dl(){Ti.stop()}function Ul(){Ti.start()}let Ti=new uh;Ti.setAnimationLoop(kn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(x){Xt=x,k.setAnimationLoop(x),x===null?Ti.stop():Ti.start()},k.addEventListener("sessionstart",Dl),k.addEventListener("sessionend",Ul),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(P),P=k.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,P,T),p=Xe.get(x,S.length),p.init(P),S.push(p),ue.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Fe.setFromProjectionMatrix(ue),K=this.localClippingEnabled,W=ee.init(this.clippingPlanes,K),y=de.get(x,f.length),y.init(),f.push(y),k.enabled===!0&&k.isPresenting===!0){let te=b.xr.getDepthSensingMesh();te!==null&&$a(te,P,-1/0,b.sortObjects)}$a(x,P,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(H,se),qe=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,qe&&Ae.addToRenderList(y,x),this.info.render.frame++,W===!0&&ee.beginShadows();let F=p.state.shadowsArray;pe.render(F,x,P),W===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=y.opaque,I=y.transmissive;if(p.setupLights(),P.isArrayCamera){let te=P.cameras;if(I.length>0)for(let oe=0,ge=te.length;oe<ge;oe++){let ve=te[oe];Fl(O,I,x,ve)}qe&&Ae.render(x);for(let oe=0,ge=te.length;oe<ge;oe++){let ve=te[oe];Nl(y,x,ve,ve.viewport)}}else I.length>0&&Fl(O,I,x,P),qe&&Ae.render(x),Nl(y,x,P);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),x.isScene===!0&&x.onAfterRender(b,x,P),it.resetDefaultState(),D=-1,Y=null,S.pop(),S.length>0?(p=S[S.length-1],W===!0&&ee.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,f.pop(),f.length>0?y=f[f.length-1]:y=null};function $a(x,P,F,O){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)F=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Fe.intersectsSprite(x)){O&&Me.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ue);let oe=X.update(x),ge=x.material;ge.visible&&y.push(x,oe,ge,F,Me.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Fe.intersectsObject(x))){let oe=X.update(x),ge=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Me.copy(x.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Me.copy(oe.boundingSphere.center)),Me.applyMatrix4(x.matrixWorld).applyMatrix4(ue)),Array.isArray(ge)){let ve=oe.groups;for(let Se=0,we=ve.length;Se<we;Se++){let ye=ve[Se],Qe=ge[ye.materialIndex];Qe&&Qe.visible&&y.push(x,oe,Qe,F,Me.z,ye)}}else ge.visible&&y.push(x,oe,ge,F,Me.z,null)}}let te=x.children;for(let oe=0,ge=te.length;oe<ge;oe++)$a(te[oe],P,F,O)}function Nl(x,P,F,O){let I=x.opaque,te=x.transmissive,oe=x.transparent;p.setupLightsView(F),W===!0&&ee.setGlobalState(b.clippingPlanes,F),O&&Te.viewport(g.copy(O)),I.length>0&&xr(I,P,F),te.length>0&&xr(te,P,F),oe.length>0&&xr(oe,P,F),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Fl(x,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new Jn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?tr:Zn,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let te=p.state.transmissionRenderTarget[O.id],oe=O.viewport||g;te.setSize(oe.z,oe.w);let ge=b.getRenderTarget();b.setRenderTarget(te),b.getClearColor(z),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),qe&&Ae.render(F);let ve=b.toneMapping;b.toneMapping=pi;let Se=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),W===!0&&ee.setGlobalState(b.clippingPlanes,O),xr(x,F,O),E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ye=0,Qe=P.length;ye<Qe;ye++){let rt=P[ye],ht=rt.object,nn=rt.geometry,Je=rt.material,be=rt.group;if(Je.side===on&&ht.layers.test(O.layers)){let At=Je.side;Je.side=Jt,Je.needsUpdate=!0,Ol(ht,F,O,nn,Je,be),Je.side=At,Je.needsUpdate=!0,we=!0}}we===!0&&(E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te))}b.setRenderTarget(ge),b.setClearColor(z,G),Se!==void 0&&(O.viewport=Se),b.toneMapping=ve}function xr(x,P,F){let O=P.isScene===!0?P.overrideMaterial:null;for(let I=0,te=x.length;I<te;I++){let oe=x[I],ge=oe.object,ve=oe.geometry,Se=O===null?oe.material:O,we=oe.group;ge.layers.test(F.layers)&&Ol(ge,P,F,ve,Se,we)}}function Ol(x,P,F,O,I,te){x.onBeforeRender(b,P,F,O,I,te),x.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),I.onBeforeRender(b,P,F,O,x,te),I.transparent===!0&&I.side===on&&I.forceSinglePass===!1?(I.side=Jt,I.needsUpdate=!0,b.renderBufferDirect(F,P,O,I,x,te),I.side=mi,I.needsUpdate=!0,b.renderBufferDirect(F,P,O,I,x,te),I.side=on):b.renderBufferDirect(F,P,O,I,x,te),x.onAfterRender(b,P,F,O,I,te)}function yr(x,P,F){P.isScene!==!0&&(P=ze);let O=Pe.get(x),I=p.state.lights,te=p.state.shadowsArray,oe=I.state.version,ge=xe.getParameters(x,I.state,te,P,F),ve=xe.getProgramCacheKey(ge),Se=O.programs;O.environment=x.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(x.isMeshStandardMaterial?N:v).get(x.envMap||O.environment),O.envMapRotation=O.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Se===void 0&&(x.addEventListener("dispose",Ge),Se=new Map,O.programs=Se);let we=Se.get(ve);if(we!==void 0){if(O.currentProgram===we&&O.lightsStateVersion===oe)return zl(x,ge),we}else ge.uniforms=xe.getUniforms(x),x.onBeforeCompile(ge,b),we=xe.acquireProgram(ge,ve),Se.set(ve,we),O.uniforms=ge.uniforms;let ye=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ye.clippingPlanes=ee.uniform),zl(x,ge),O.needsLights=af(x),O.lightsStateVersion=oe,O.needsLights&&(ye.ambientLightColor.value=I.state.ambient,ye.lightProbe.value=I.state.probe,ye.directionalLights.value=I.state.directional,ye.directionalLightShadows.value=I.state.directionalShadow,ye.spotLights.value=I.state.spot,ye.spotLightShadows.value=I.state.spotShadow,ye.rectAreaLights.value=I.state.rectArea,ye.ltc_1.value=I.state.rectAreaLTC1,ye.ltc_2.value=I.state.rectAreaLTC2,ye.pointLights.value=I.state.point,ye.pointLightShadows.value=I.state.pointShadow,ye.hemisphereLights.value=I.state.hemi,ye.directionalShadowMap.value=I.state.directionalShadowMap,ye.directionalShadowMatrix.value=I.state.directionalShadowMatrix,ye.spotShadowMap.value=I.state.spotShadowMap,ye.spotLightMatrix.value=I.state.spotLightMatrix,ye.spotLightMap.value=I.state.spotLightMap,ye.pointShadowMap.value=I.state.pointShadowMap,ye.pointShadowMatrix.value=I.state.pointShadowMatrix),O.currentProgram=we,O.uniformsList=null,we}function Bl(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=ms.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function zl(x,P){let F=Pe.get(x);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function sf(x,P,F,O,I){P.isScene!==!0&&(P=ze),E.resetTextureUnits();let te=P.fog,oe=O.isMeshStandardMaterial?P.environment:null,ge=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:bi,ve=(O.isMeshStandardMaterial?N:v).get(O.envMap||oe),Se=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,we=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ye=!!F.morphAttributes.position,Qe=!!F.morphAttributes.normal,rt=!!F.morphAttributes.color,ht=pi;O.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ht=b.toneMapping);let nn=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Je=nn!==void 0?nn.length:0,be=Pe.get(O),At=p.state.lights;if(W===!0&&(K===!0||x!==Y)){let ln=x===Y&&O.id===D;ee.setState(O,x,ln)}let $e=!1;O.version===be.__version?(be.needsLights&&be.lightsStateVersion!==At.state.version||be.outputColorSpace!==ge||I.isBatchedMesh&&be.batching===!1||!I.isBatchedMesh&&be.batching===!0||I.isBatchedMesh&&be.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&be.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&be.instancing===!1||!I.isInstancedMesh&&be.instancing===!0||I.isSkinnedMesh&&be.skinning===!1||!I.isSkinnedMesh&&be.skinning===!0||I.isInstancedMesh&&be.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&be.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&be.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&be.instancingMorph===!1&&I.morphTexture!==null||be.envMap!==ve||O.fog===!0&&be.fog!==te||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ee.numPlanes||be.numIntersection!==ee.numIntersection)||be.vertexAlphas!==Se||be.vertexTangents!==we||be.morphTargets!==ye||be.morphNormals!==Qe||be.morphColors!==rt||be.toneMapping!==ht||be.morphTargetsCount!==Je)&&($e=!0):($e=!0,be.__version=O.version);let xn=be.currentProgram;$e===!0&&(xn=yr(O,P,I));let Zi=!1,sn=!1,Ka=!1,ft=xn.getUniforms(),ri=be.uniforms;if(Te.useProgram(xn.program)&&(Zi=!0,sn=!0,Ka=!0),O.id!==D&&(D=O.id,sn=!0),Zi||Y!==x){We.reverseDepthBuffer?(fe.copy(x.projectionMatrix),Qf(fe),jf(fe),ft.setValue(C,"projectionMatrix",fe)):ft.setValue(C,"projectionMatrix",x.projectionMatrix),ft.setValue(C,"viewMatrix",x.matrixWorldInverse);let ln=ft.map.cameraPosition;ln!==void 0&&ln.setValue(C,Ee.setFromMatrixPosition(x.matrixWorld)),We.logarithmicDepthBuffer&&ft.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ft.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),Y!==x&&(Y=x,sn=!0,Ka=!0)}if(I.isSkinnedMesh){ft.setOptional(C,I,"bindMatrix"),ft.setOptional(C,I,"bindMatrixInverse");let ln=I.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ft.setValue(C,"boneTexture",ln.boneTexture,E))}I.isBatchedMesh&&(ft.setOptional(C,I,"batchingTexture"),ft.setValue(C,"batchingTexture",I._matricesTexture,E),ft.setOptional(C,I,"batchingIdTexture"),ft.setValue(C,"batchingIdTexture",I._indirectTexture,E),ft.setOptional(C,I,"batchingColorTexture"),I._colorsTexture!==null&&ft.setValue(C,"batchingColorTexture",I._colorsTexture,E));let Qa=F.morphAttributes;if((Qa.position!==void 0||Qa.normal!==void 0||Qa.color!==void 0)&&Ce.update(I,F,xn),(sn||be.receiveShadow!==I.receiveShadow)&&(be.receiveShadow=I.receiveShadow,ft.setValue(C,"receiveShadow",I.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(ri.envMap.value=ve,ri.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(ri.envMapIntensity.value=P.environmentIntensity),sn&&(ft.setValue(C,"toneMappingExposure",b.toneMappingExposure),be.needsLights&&rf(ri,Ka),te&&O.fog===!0&&re.refreshFogUniforms(ri,te),re.refreshMaterialUniforms(ri,O,Q,B,p.state.transmissionRenderTarget[x.id]),ms.upload(C,Bl(be),ri,E)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ms.upload(C,Bl(be),ri,E),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ft.setValue(C,"center",I.center),ft.setValue(C,"modelViewMatrix",I.modelViewMatrix),ft.setValue(C,"normalMatrix",I.normalMatrix),ft.setValue(C,"modelMatrix",I.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let ln=O.uniformsGroups;for(let ja=0,of=ln.length;ja<of;ja++){let kl=ln[ja];R.update(kl,xn),R.bind(kl,xn)}}return xn}function rf(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function af(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(x,P,F){Pe.get(x.texture).__webglTexture=P,Pe.get(x.depthTexture).__webglTexture=F;let O=Pe.get(x);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,P){let F=Pe.get(x);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,F=0){T=x,U=P,A=F;let O=!0,I=null,te=!1,oe=!1;if(x){let ve=Pe.get(x);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(C.FRAMEBUFFER,null),O=!1;else if(ve.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(ve.__hasExternalTextures)E.rebindTextures(x,Pe.get(x.texture).__webglTexture,Pe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ye=x.depthTexture;if(ve.__boundDepthTexture!==ye){if(ye!==null&&Pe.has(ye)&&(x.width!==ye.image.width||x.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}let Se=x.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(oe=!0);let we=Pe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(we[P])?I=we[P][F]:I=we[P],te=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?I=Pe.get(x).__webglMultisampledFramebuffer:Array.isArray(we)?I=we[F]:I=we,g.copy(x.viewport),M.copy(x.scissor),V=x.scissorTest}else g.copy(he).multiplyScalar(Q).floor(),M.copy(_e).multiplyScalar(Q).floor(),V=Be;if(Te.bindFramebuffer(C.FRAMEBUFFER,I)&&O&&Te.drawBuffers(x,I),Te.viewport(g),Te.scissor(M),Te.setScissorTest(V),te){let ve=Pe.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+P,ve.__webglTexture,F)}else if(oe){let ve=Pe.get(x.texture),Se=P||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.__webglTexture,F||0,Se)}D=-1},this.readRenderTargetPixels=function(x,P,F,O,I,te,oe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&oe!==void 0&&(ge=ge[oe]),ge){Te.bindFramebuffer(C.FRAMEBUFFER,ge);try{let ve=x.texture,Se=ve.format,we=ve.type;if(!We.textureFormatReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-O&&F>=0&&F<=x.height-I&&C.readPixels(P,F,O,I,Le.convert(Se),Le.convert(we),te)}finally{let ve=T!==null?Pe.get(T).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(x,P,F,O,I,te,oe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&oe!==void 0&&(ge=ge[oe]),ge){let ve=x.texture,Se=ve.format,we=ve.type;if(!We.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=x.width-O&&F>=0&&F<=x.height-I){Te.bindFramebuffer(C.FRAMEBUFFER,ge);let ye=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ye),C.bufferData(C.PIXEL_PACK_BUFFER,te.byteLength,C.STREAM_READ),C.readPixels(P,F,O,I,Le.convert(Se),Le.convert(we),0);let Qe=T!==null?Pe.get(T).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Qe);let rt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Kf(C,rt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ye),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,te),C.deleteBuffer(ye),C.deleteSync(rt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,P=null,F=0){x.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,x=arguments[1]);let O=Math.pow(2,-F),I=Math.floor(x.image.width*O),te=Math.floor(x.image.height*O),oe=P!==null?P.x:0,ge=P!==null?P.y:0;E.setTexture2D(x,0),C.copyTexSubImage2D(C.TEXTURE_2D,F,0,0,oe,ge,I,te),Te.unbindTexture()},this.copyTextureToTexture=function(x,P,F=null,O=null,I=0){x.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,x=arguments[1],P=arguments[2],I=arguments[3]||0,F=null);let te,oe,ge,ve,Se,we;F!==null?(te=F.max.x-F.min.x,oe=F.max.y-F.min.y,ge=F.min.x,ve=F.min.y):(te=x.image.width,oe=x.image.height,ge=0,ve=0),O!==null?(Se=O.x,we=O.y):(Se=0,we=0);let ye=Le.convert(P.format),Qe=Le.convert(P.type);E.setTexture2D(P,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,P.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,P.unpackAlignment);let rt=C.getParameter(C.UNPACK_ROW_LENGTH),ht=C.getParameter(C.UNPACK_IMAGE_HEIGHT),nn=C.getParameter(C.UNPACK_SKIP_PIXELS),Je=C.getParameter(C.UNPACK_SKIP_ROWS),be=C.getParameter(C.UNPACK_SKIP_IMAGES),At=x.isCompressedTexture?x.mipmaps[I]:x.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,At.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,ve),x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,I,Se,we,te,oe,ye,Qe,At.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,I,Se,we,At.width,At.height,ye,At.data):C.texSubImage2D(C.TEXTURE_2D,I,Se,we,te,oe,ye,Qe,At),C.pixelStorei(C.UNPACK_ROW_LENGTH,rt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht),C.pixelStorei(C.UNPACK_SKIP_PIXELS,nn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Je),C.pixelStorei(C.UNPACK_SKIP_IMAGES,be),I===0&&P.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Te.unbindTexture()},this.copyTextureToTexture3D=function(x,P,F=null,O=null,I=0){x.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,x=arguments[2],P=arguments[3],I=arguments[4]||0);let te,oe,ge,ve,Se,we,ye,Qe,rt,ht=x.isCompressedTexture?x.mipmaps[I]:x.image;F!==null?(te=F.max.x-F.min.x,oe=F.max.y-F.min.y,ge=F.max.z-F.min.z,ve=F.min.x,Se=F.min.y,we=F.min.z):(te=ht.width,oe=ht.height,ge=ht.depth,ve=0,Se=0,we=0),O!==null?(ye=O.x,Qe=O.y,rt=O.z):(ye=0,Qe=0,rt=0);let nn=Le.convert(P.format),Je=Le.convert(P.type),be;if(P.isData3DTexture)E.setTexture3D(P,0),be=C.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)E.setTexture2DArray(P,0),be=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,P.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,P.unpackAlignment);let At=C.getParameter(C.UNPACK_ROW_LENGTH),$e=C.getParameter(C.UNPACK_IMAGE_HEIGHT),xn=C.getParameter(C.UNPACK_SKIP_PIXELS),Zi=C.getParameter(C.UNPACK_SKIP_ROWS),sn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ve),C.pixelStorei(C.UNPACK_SKIP_ROWS,Se),C.pixelStorei(C.UNPACK_SKIP_IMAGES,we),x.isDataTexture||x.isData3DTexture?C.texSubImage3D(be,I,ye,Qe,rt,te,oe,ge,nn,Je,ht.data):P.isCompressedArrayTexture?C.compressedTexSubImage3D(be,I,ye,Qe,rt,te,oe,ge,nn,ht.data):C.texSubImage3D(be,I,ye,Qe,rt,te,oe,ge,nn,Je,ht),C.pixelStorei(C.UNPACK_ROW_LENGTH,At),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,$e),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,sn),I===0&&P.generateMipmaps&&C.generateMipmap(be),Te.unbindTexture()},this.initRenderTarget=function(x){Pe.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),Te.unbindTexture()},this.resetState=function(){U=0,A=0,T=null,Te.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cl?"display-p3":"srgb",t.unpackColorSpace=Ke.workingColorSpace===Pa?"display-p3":"srgb"}},pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ma=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bu=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,u,l=Zt,c=Zt,h,d){super(null,a,o,u,l,c,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new tt,Oc=new tt,Hr=[],Bc=new $n,Zm=new tt,Vs=new gt,Hs=new vi,_a=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Bc.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Bc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Hs.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Oc.multiplyMatrices(n,ls),Vs.matrixWorld=Oc,Vs.raycast(e,Hr);for(let a=0,o=Hr.length;a<o;a++){let u=Hr[a];u.instanceId=r,u.object=this,t.push(u)}Hr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(s*this.count),s,this.count,rl,Un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,u=s*e;r[u]=o,r.set(n,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ks=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},va=new L,xa=new L,zc=new tt,Gs=new Zs,Gr=new vi,Lo=new L,kc=new L,zu=class extends bt{constructor(e=new fn,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)va.fromBufferAttribute(t,s-1),xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=va.distanceTo(xa);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;zc.copy(s).invert(),Gs.copy(e.ray).applyMatrix4(zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let y=m,p=_-1;y<p;y+=l){let f=c.getX(y),S=c.getX(y+1),b=Wr(this,e,Gs,u,f,S);b&&t.push(b)}if(this.isLineLoop){let y=c.getX(_-1),p=c.getX(m),f=Wr(this,e,Gs,u,y,p);f&&t.push(f)}}else{let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let y=m,p=_-1;y<p;y+=l){let f=Wr(this,e,Gs,u,y,y+1);f&&t.push(f)}if(this.isLineLoop){let y=Wr(this,e,Gs,u,_-1,m);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(va.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),t.distanceSqToSegment(va,xa,Lo,kc)>n)return;Lo.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Lo);if(!(u<e.near||u>e.far))return{distance:u,point:kc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Vc=new L,Hc=new L,ya=class extends zu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vc.fromBufferAttribute(t,s),Hc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vc.distanceTo(Hc);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ba=class extends Kt{constructor(e,t,n,s,r,a,o,u,l){super(e,t,n,s,r,a,o,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ku=class i extends fn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let b=new L,w=new L,U=new L;for(let A=0;A<t.length;A+=3)m(t[A+0],b),m(t[A+1],w),m(t[A+2],U),u(b,w,U,S)}function u(S,b,w,U){let A=U+1,T=[];for(let D=0;D<=A;D++){T[D]=[];let Y=S.clone().lerp(w,D/A),g=b.clone().lerp(w,D/A),M=A-D;for(let V=0;V<=M;V++)V===0&&D===A?T[D][V]=Y:T[D][V]=Y.clone().lerp(g,V/M)}for(let D=0;D<A;D++)for(let Y=0;Y<2*(A-D)-1;Y++){let g=Math.floor(Y/2);Y%2===0?(d(T[D][g+1]),d(T[D+1][g]),d(T[D][g])):(d(T[D][g+1]),d(T[D+1][g+1]),d(T[D+1][g]))}}function l(S){let b=new L;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(S),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}function c(){let S=new L;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let w=p(S)/2/Math.PI+.5,U=f(S)/Math.PI+.5;a.push(w,1-U)}_(),h()}function h(){for(let S=0;S<a.length;S+=6){let b=a[S+0],w=a[S+2],U=a[S+4],A=Math.max(b,w,U),T=Math.min(b,w,U);A>.9&&T<.1&&(b<.2&&(a[S+0]+=1),w<.2&&(a[S+2]+=1),U<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function m(S,b){let w=S*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function _(){let S=new L,b=new L,w=new L,U=new L,A=new ke,T=new ke,D=new ke;for(let Y=0,g=0;Y<r.length;Y+=9,g+=6){S.set(r[Y+0],r[Y+1],r[Y+2]),b.set(r[Y+3],r[Y+4],r[Y+5]),w.set(r[Y+6],r[Y+7],r[Y+8]),A.set(a[g+0],a[g+1]),T.set(a[g+2],a[g+3]),D.set(a[g+4],a[g+5]),U.copy(S).add(b).add(w).divideScalar(3);let M=p(U);y(A,g+0,S,M),y(T,g+2,b,M),y(D,g+4,w,M)}}function y(S,b,w,U){U<0&&S.x===1&&(a[b]=S.x-1),w.x===0&&w.z===0&&(a[b]=U/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ma=class i extends ku{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ms=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sa=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vu=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=e,o=2*t-n;break;case Yl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case ql:a=e,u=2*n-t;break;case Yl:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(u-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),y=_*_,p=y*_,f=-d*p+2*d*y-d*_,S=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*_+1,b=(-1-m)*p+(1.5+m)*y+.5*_,w=m*p-m*y;for(let U=0;U!==o;++U)r[U]=f*a[c+U]+S*a[l+U]+b*a[u+U]+w*a[h+U];return r}},Hu=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,c=(n-t)/(s-t),h=1-c;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[u+d]*c;return r}},Gu=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case yu:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return yu;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(s!==void 0&&Jm(s))for(let o=0,u=s.length;o!==u;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=e.length-1,a=1;for(let o=1;o<r;++o){let u=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)u=!0;else{let h=o*n,d=h-n,m=h+n;for(let _=0;_!==n;++_){let y=t[h+_];if(y!==t[d+_]||y!==t[m+_]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,u=a*n,l=0;l!==n;++l)t[u+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=yu;var Vi=class extends An{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Qr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wu=class extends An{};Wu.prototype.ValueTypeName="color";var Xu=class extends An{};Xu.prototype.ValueTypeName="number";var qu=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)_i.slerpFlat(r,0,a,l-o,a,l,u);return r}},wa=class extends An{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends An{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Qr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends An{};Yu.prototype.ValueTypeName="vector";var Zu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,u,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return u?u(c):c},this.setURLModifier=function(c){return u=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],_=l[h+1];if(m.global&&(m.lastIndex=0),m.test(c))return _}return null}}},$m=new Zu,Ju=class{constructor(e){this.manager=e!==void 0?e:$m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ea=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Do=new tt,Gc=new L,Wc=new L,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wc),t.updateMatrixWorld(),Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xc=new tt,Ws=new L,Uo=new L,$u=class extends Ta{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),Uo.copy(n.position),Uo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uo),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}},js=class extends Qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ku=class extends Ta{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fl="\\[\\]\\.:\\/",Km=new RegExp("["+fl+"]","g"),dl="[^"+fl+"]",Qm="[^"+fl.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",dl),e2=/(WCOD+)?/.source.replace("WCOD",Qm),t2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),n2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),i2=new RegExp("^"+jm+e2+t2+n2+"$"),s2=["material","materials","bones","map"],Qu=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(e){let t=i2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Qu;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k2=new Float32Array(1);var qc=new tt,Aa=class{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(e,t=!0,n=[]){return ju(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ju(e[s],this,n,t);return n.sort(Yc),n}};function Yc(i,e){return i.distance-e.distance}function ju(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ju(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:el}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=el);var dn=Uint8Array,Es=Uint16Array,a2=Int32Array,dh=new dn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ph=new dn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o2=new dn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mh=function(i,e){for(var t=new Es(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new a2(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},gh=mh(dh,2),_h=gh.b,u2=gh.r;_h[28]=258,u2[258]=28;var vh=mh(ph,0),l2=vh.b,V2=vh.r,gl=new Es(32768);for(Ze=0;Ze<32768;++Ze)Qn=(Ze&43690)>>1|(Ze&21845)<<1,Qn=(Qn&52428)>>2|(Qn&13107)<<2,Qn=(Qn&61680)>>4|(Qn&3855)<<4,gl[Ze]=((Qn&65280)>>8|(Qn&255)<<8)>>1;var Qn,Ze,ir=function(i,e,t){for(var n=i.length,s=0,r=new Es(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Es(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Es(1<<e);var u=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],c=e-i[s],h=a[i[s]-1]++<<c,d=h|(1<<c)-1;h<=d;++h)o[gl[h]>>u]=l}else for(o=new Es(n),s=0;s<n;++s)i[s]&&(o[s]=gl[a[i[s]-1]++]>>15-i[s]);return o},sr=new dn(288);for(Ze=0;Ze<144;++Ze)sr[Ze]=8;var Ze;for(Ze=144;Ze<256;++Ze)sr[Ze]=9;var Ze;for(Ze=256;Ze<280;++Ze)sr[Ze]=7;var Ze;for(Ze=280;Ze<288;++Ze)sr[Ze]=8;var Ze,xh=new dn(32);for(Ze=0;Ze<32;++Ze)xh[Ze]=5;var Ze;var c2=ir(sr,9,1);var h2=ir(xh,5,1),pl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Cn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ml=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},f2=function(i){return(i+7)/8|0},d2=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new dn(i.subarray(e,t))};var p2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Rn=function(i,e,t){var n=new Error(e||p2[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Rn),!t)throw n;return n},m2=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new dn(0);var a=!t,o=a||e.i!=2,u=e.i;a&&(t=new dn(s*3));var l=function(qe){var Oe=t.length;if(qe>Oe){var C=new dn(Math.max(Oe*2,qe));C.set(t),t=C}},c=e.f||0,h=e.p||0,d=e.b||0,m=e.l,_=e.d,y=e.m,p=e.n,f=s*8;do{if(!m){c=Cn(i,h,1);var S=Cn(i,h+1,3);if(h+=3,S)if(S==1)m=c2,_=h2,y=9,p=5;else if(S==2){var A=Cn(i,h,31)+257,T=Cn(i,h+10,15)+4,D=A+Cn(i,h+5,31)+1;h+=14;for(var Y=new dn(D),g=new dn(19),M=0;M<T;++M)g[o2[M]]=Cn(i,h+M*3,7);h+=T*3;for(var V=pl(g),z=(1<<V)-1,G=ir(g,V,1),M=0;M<D;){var $=G[Cn(i,h,z)];h+=$&15;var b=$>>4;if(b<16)Y[M++]=b;else{var B=0,Q=0;for(b==16?(Q=3+Cn(i,h,3),h+=2,B=Y[M-1]):b==17?(Q=3+Cn(i,h,7),h+=3):b==18&&(Q=11+Cn(i,h,127),h+=7);Q--;)Y[M++]=B}}var H=Y.subarray(0,A),se=Y.subarray(A);y=pl(H),p=pl(se),m=ir(H,y,1),_=ir(se,p,1)}else Rn(1);else{var b=f2(h)+4,w=i[b-4]|i[b-3]<<8,U=b+w;if(U>s){u&&Rn(0);break}o&&l(d+w),t.set(i.subarray(b,U),d),e.b=d+=w,e.p=h=U*8,e.f=c;continue}if(h>f){u&&Rn(0);break}}o&&l(d+131072);for(var he=(1<<y)-1,_e=(1<<p)-1,Be=h;;Be=h){var B=m[ml(i,h)&he],Fe=B>>4;if(h+=B&15,h>f){u&&Rn(0);break}if(B||Rn(2),Fe<256)t[d++]=Fe;else if(Fe==256){Be=h,m=null;break}else{var W=Fe-254;if(Fe>264){var M=Fe-257,K=dh[M];W=Cn(i,h,(1<<K)-1)+_h[M],h+=K}var fe=_[ml(i,h)&_e],ue=fe>>4;fe||Rn(3),h+=fe&15;var se=l2[ue];if(ue>3){var K=ph[ue];se+=ml(i,h)&(1<<K)-1,h+=K}if(h>f){u&&Rn(0);break}o&&l(d+131072);var Ee=d+W;if(d<se){var Me=r-se,ze=Math.min(se,Ee);for(Me+d<0&&Rn(3);d<ze;++d)t[d]=n[Me+d]}for(;d<Ee;++d)t[d]=t[d-se]}}e.l=m,e.p=Be,e.b=d,e.f=c,m&&(c=1,e.m=y,e.d=_,e.n=p)}while(!c);return d!=t.length&&a?d2(t,0,d):t.subarray(0,d)};var g2=new dn(0);var _2=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Rn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Rn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function yh(i,e){return m2(i.subarray(_2(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var v2=typeof TextDecoder<"u"&&new TextDecoder,x2=0;try{v2.decode(g2,{stream:!0}),x2=1}catch{}var bh=[[-38,-13,.04,.575,.575,2],[-25,16,.04,.575,.575,2],[-27,34,.04,.575,.575,2],[-36,19,.04,.575,.575,2],[38,-13,.04,.575,.575,2],[25,16,.04,.575,.575,2],[27,34,.04,.575,.575,2],[36,19,.04,.575,.575,2],[-49,-5,0,.31,.31,2],[-56,-5,0,.31,.31,2],[-73,-5,0,.31,.31,2],[-85,-5,0,.31,.31,2],[-97,-5,0,.31,.31,2],[-109,-5,0,.31,.31,2],[-121,-5,0,.31,.31,2],[-133,-5,0,.31,.31,2],[-49,-16,.04,2.11,1.47,2],[-49,-11.8,.04,2.11,1.47,2],[-55,-16,.04,2.11,1.47,2],[-55,-11.8,.04,2.11,1.47,2],[-81,-16,.04,2.11,1.47,2],[-81,-11.8,.04,2.11,1.47,2],[-89,-16,.04,2.11,1.47,2],[-89,-11.8,.04,2.11,1.47,2],[-97,-16,.04,2.11,1.47,2],[-97,-11.8,.04,2.11,1.47,2],[-105,-16,.04,2.11,1.47,2],[-105,-11.8,.04,2.11,1.47,2],[-113,-16,.04,2.11,1.47,2],[-113,-11.8,.04,2.11,1.47,2],[-121,-16,.04,2.11,1.47,2],[-121,-11.8,.04,2.11,1.47,2],[-129,-16,.04,2.11,1.47,2],[-129,-11.8,.04,2.11,1.47,2],[-50,1,.04,.455,2.81,2],[-50,8,.04,.455,2.81,2],[-53,1,.04,.455,2.81,2],[-53,8,.04,.455,2.81,2],[-56,1,.04,.455,2.81,2],[-56,8,.04,.455,2.81,2],[-60,1,.04,.455,2.81,2],[-60,8,.04,.455,2.81,2],[-64,1,.04,.455,2.81,2],[-64,8,.04,.455,2.81,2],[-68,1,.04,.455,2.81,2],[-68,8,.04,.455,2.81,2],[-72,1,.04,.455,2.81,2],[-72,8,.04,.455,2.81,2],[-76,1,.04,.455,2.81,2],[-76,8,.04,.455,2.81,2],[-80,1,.04,.455,2.81,2],[-80,8,.04,.455,2.81,2],[-84,1,.04,.455,2.81,2],[-84,8,.04,.455,2.81,2],[-89,1,.04,.455,2.81,2],[-89,8,.04,.455,2.81,2],[-94,1,.04,.455,2.81,2],[-94,8,.04,.455,2.81,2],[-99,1,.04,.455,2.81,2],[-99,8,.04,.455,2.81,2],[-104,1,.04,.455,2.81,2],[-104,8,.04,.455,2.81,2],[-109,1,.04,.455,2.81,2],[-109,8,.04,.455,2.81,2],[-114,1,.04,.455,2.81,2],[-114,8,.04,.455,2.81,2],[-119,1,.04,.455,2.81,2],[-119,8,.04,.455,2.81,2],[-124,1,.04,.455,2.81,2],[-124,8,.04,.455,2.81,2],[-129,1,.04,.455,2.81,2],[-129,8,.04,.455,2.81,2],[-134,1,.04,.455,2.81,2],[-134,8,.04,.455,2.81,2],[-49,-8.7,.04,.575,.575,2],[-57,-8.7,.04,.575,.575,2],[-80,-8.7,.04,.575,.575,2],[-96,-8.7,.04,.575,.575,2],[-119,-8.7,.04,.575,.575,2],[-49,-5,5.2,.31,.31,2],[-56,-5,5.2,.31,.31,2],[-73,-5,5.2,.31,.31,2],[-85,-5,5.2,.31,.31,2],[-97,-5,5.2,.31,.31,2],[-109,-5,5.2,.31,.31,2],[-121,-5,5.2,.31,.31,2],[-133,-5,5.2,.31,.31,2],[-49,-16,5.24,2.11,1.47,2],[-49,-11.8,5.24,2.11,1.47,2],[-55,-16,5.24,2.11,1.47,2],[-55,-11.8,5.24,2.11,1.47,2],[-81,-16,5.24,2.11,1.47,2],[-81,-11.8,5.24,2.11,1.47,2],[-89,-16,5.24,2.11,1.47,2],[-89,-11.8,5.24,2.11,1.47,2],[-97,-16,5.24,2.11,1.47,2],[-97,-11.8,5.24,2.11,1.47,2],[-105,-16,5.24,2.11,1.47,2],[-105,-11.8,5.24,2.11,1.47,2],[-113,-16,5.24,2.11,1.47,2],[-113,-11.8,5.24,2.11,1.47,2],[-121,-16,5.24,2.11,1.47,2],[-121,-11.8,5.24,2.11,1.47,2],[-129,-16,5.24,2.11,1.47,2],[-129,-11.8,5.24,2.11,1.47,2],[-50,1,5.24,.455,2.81,2],[-50,8,5.24,.455,2.81,2],[-53,1,5.24,.455,2.81,2],[-53,8,5.24,.455,2.81,2],[-56,1,5.24,.455,2.81,2],[-56,8,5.24,.455,2.81,2],[-60,1,5.24,.455,2.81,2],[-60,8,5.24,.455,2.81,2],[-64,1,5.24,.455,2.81,2],[-64,8,5.24,.455,2.81,2],[-68,1,5.24,.455,2.81,2],[-68,8,5.24,.455,2.81,2],[-72,1,5.24,.455,2.81,2],[-72,8,5.24,.455,2.81,2],[-76,1,5.24,.455,2.81,2],[-76,8,5.24,.455,2.81,2],[-80,1,5.24,.455,2.81,2],[-80,8,5.24,.455,2.81,2],[-84,1,5.24,.455,2.81,2],[-84,8,5.24,.455,2.81,2],[-89,1,5.24,.455,2.81,2],[-89,8,5.24,.455,2.81,2],[-94,1,5.24,.455,2.81,2],[-94,8,5.24,.455,2.81,2],[-99,1,5.24,.455,2.81,2],[-99,8,5.24,.455,2.81,2],[-104,1,5.24,.455,2.81,2],[-104,8,5.24,.455,2.81,2],[-109,1,5.24,.455,2.81,2],[-109,8,5.24,.455,2.81,2],[-114,1,5.24,.455,2.81,2],[-114,8,5.24,.455,2.81,2],[-119,1,5.24,.455,2.81,2],[-119,8,5.24,.455,2.81,2],[-124,1,5.24,.455,2.81,2],[-124,8,5.24,.455,2.81,2],[-129,1,5.24,.455,2.81,2],[-129,8,5.24,.455,2.81,2],[-134,1,5.24,.455,2.81,2],[-134,8,5.24,.455,2.81,2],[-49,-8.7,5.24,.575,.575,2],[-57,-8.7,5.24,.575,.575,2],[-80,-8.7,5.24,.575,.575,2],[-96,-8.7,5.24,.575,.575,2],[-119,-8.7,5.24,.575,.575,2],[-49,-5,10.4,.31,.31,2],[-56,-5,10.4,.31,.31,2],[-73,-5,10.4,.31,.31,2],[-85,-5,10.4,.31,.31,2],[-97,-5,10.4,.31,.31,2],[-109,-5,10.4,.31,.31,2],[-121,-5,10.4,.31,.31,2],[-133,-5,10.4,.31,.31,2],[-49,-16,10.44,2.11,1.47,2],[-49,-11.8,10.44,2.11,1.47,2],[-55,-16,10.44,2.11,1.47,2],[-55,-11.8,10.44,2.11,1.47,2],[-81,-16,10.44,2.11,1.47,2],[-81,-11.8,10.44,2.11,1.47,2],[-89,-16,10.44,2.11,1.47,2],[-89,-11.8,10.44,2.11,1.47,2],[-97,-16,10.44,2.11,1.47,2],[-97,-11.8,10.44,2.11,1.47,2],[-105,-16,10.44,2.11,1.47,2],[-105,-11.8,10.44,2.11,1.47,2],[-113,-16,10.44,2.11,1.47,2],[-113,-11.8,10.44,2.11,1.47,2],[-121,-16,10.44,2.11,1.47,2],[-121,-11.8,10.44,2.11,1.47,2],[-129,-16,10.44,2.11,1.47,2],[-129,-11.8,10.44,2.11,1.47,2],[-50,1,10.44,.455,2.81,2],[-50,8,10.44,.455,2.81,2],[-53,1,10.44,.455,2.81,2],[-53,8,10.44,.455,2.81,2],[-56,1,10.44,.455,2.81,2],[-56,8,10.44,.455,2.81,2],[-60,1,10.44,.455,2.81,2],[-60,8,10.44,.455,2.81,2],[-64,1,10.44,.455,2.81,2],[-64,8,10.44,.455,2.81,2],[-68,1,10.44,.455,2.81,2],[-68,8,10.44,.455,2.81,2],[-72,1,10.44,.455,2.81,2],[-72,8,10.44,.455,2.81,2],[-76,1,10.44,.455,2.81,2],[-76,8,10.44,.455,2.81,2],[-80,1,10.44,.455,2.81,2],[-80,8,10.44,.455,2.81,2],[-84,1,10.44,.455,2.81,2],[-84,8,10.44,.455,2.81,2],[-89,1,10.44,.455,2.81,2],[-89,8,10.44,.455,2.81,2],[-94,1,10.44,.455,2.81,2],[-94,8,10.44,.455,2.81,2],[-99,1,10.44,.455,2.81,2],[-99,8,10.44,.455,2.81,2],[-104,1,10.44,.455,2.81,2],[-104,8,10.44,.455,2.81,2],[-109,1,10.44,.455,2.81,2],[-109,8,10.44,.455,2.81,2],[-114,1,10.44,.455,2.81,2],[-114,8,10.44,.455,2.81,2],[-119,1,10.44,.455,2.81,2],[-119,8,10.44,.455,2.81,2],[-124,1,10.44,.455,2.81,2],[-124,8,10.44,.455,2.81,2],[-129,1,10.44,.455,2.81,2],[-129,8,10.44,.455,2.81,2],[-134,1,10.44,.455,2.81,2],[-134,8,10.44,.455,2.81,2],[-49,-8.7,10.44,.575,.575,2],[-57,-8.7,10.44,.575,.575,2],[-80,-8.7,10.44,.575,.575,2],[-96,-8.7,10.44,.575,.575,2],[-119,-8.7,10.44,.575,.575,2],[-49,-5,15.600000000000001,.31,.31,2],[-56,-5,15.600000000000001,.31,.31,2],[-73,-5,15.600000000000001,.31,.31,2],[-85,-5,15.600000000000001,.31,.31,2],[-97,-5,15.600000000000001,.31,.31,2],[-109,-5,15.600000000000001,.31,.31,2],[-121,-5,15.600000000000001,.31,.31,2],[-133,-5,15.600000000000001,.31,.31,2],[-49,-16,15.64,2.11,1.47,2],[-49,-11.8,15.64,2.11,1.47,2],[-55,-16,15.64,2.11,1.47,2],[-55,-11.8,15.64,2.11,1.47,2],[-81,-16,15.64,2.11,1.47,2],[-81,-11.8,15.64,2.11,1.47,2],[-89,-16,15.64,2.11,1.47,2],[-89,-11.8,15.64,2.11,1.47,2],[-97,-16,15.64,2.11,1.47,2],[-97,-11.8,15.64,2.11,1.47,2],[-105,-16,15.64,2.11,1.47,2],[-105,-11.8,15.64,2.11,1.47,2],[-113,-16,15.64,2.11,1.47,2],[-113,-11.8,15.64,2.11,1.47,2],[-121,-16,15.64,2.11,1.47,2],[-121,-11.8,15.64,2.11,1.47,2],[-129,-16,15.64,2.11,1.47,2],[-129,-11.8,15.64,2.11,1.47,2],[-50,1,15.64,.455,2.81,2],[-50,8,15.64,.455,2.81,2],[-53,1,15.64,.455,2.81,2],[-53,8,15.64,.455,2.81,2],[-56,1,15.64,.455,2.81,2],[-56,8,15.64,.455,2.81,2],[-60,1,15.64,.455,2.81,2],[-60,8,15.64,.455,2.81,2],[-64,1,15.64,.455,2.81,2],[-64,8,15.64,.455,2.81,2],[-68,1,15.64,.455,2.81,2],[-68,8,15.64,.455,2.81,2],[-72,1,15.64,.455,2.81,2],[-72,8,15.64,.455,2.81,2],[-76,1,15.64,.455,2.81,2],[-76,8,15.64,.455,2.81,2],[-80,1,15.64,.455,2.81,2],[-80,8,15.64,.455,2.81,2],[-84,1,15.64,.455,2.81,2],[-84,8,15.64,.455,2.81,2],[-89,1,15.64,.455,2.81,2],[-89,8,15.64,.455,2.81,2],[-94,1,15.64,.455,2.81,2],[-94,8,15.64,.455,2.81,2],[-99,1,15.64,.455,2.81,2],[-99,8,15.64,.455,2.81,2],[-104,1,15.64,.455,2.81,2],[-104,8,15.64,.455,2.81,2],[-109,1,15.64,.455,2.81,2],[-109,8,15.64,.455,2.81,2],[-114,1,15.64,.455,2.81,2],[-114,8,15.64,.455,2.81,2],[-119,1,15.64,.455,2.81,2],[-119,8,15.64,.455,2.81,2],[-124,1,15.64,.455,2.81,2],[-124,8,15.64,.455,2.81,2],[-129,1,15.64,.455,2.81,2],[-129,8,15.64,.455,2.81,2],[-134,1,15.64,.455,2.81,2],[-134,8,15.64,.455,2.81,2],[-49,-8.7,15.64,.575,.575,2],[-57,-8.7,15.64,.575,.575,2],[-80,-8.7,15.64,.575,.575,2],[-96,-8.7,15.64,.575,.575,2],[-119,-8.7,15.64,.575,.575,2],[-49,-5,20.8,.31,.31,2],[-56,-5,20.8,.31,.31,2],[-73,-5,20.8,.31,.31,2],[-85,-5,20.8,.31,.31,2],[-97,-5,20.8,.31,.31,2],[-109,-5,20.8,.31,.31,2],[-121,-5,20.8,.31,.31,2],[-133,-5,20.8,.31,.31,2],[-49,-16,20.84,2.11,1.47,2],[-49,-11.8,20.84,2.11,1.47,2],[-55,-16,20.84,2.11,1.47,2],[-55,-11.8,20.84,2.11,1.47,2],[-81,-16,20.84,2.11,1.47,2],[-81,-11.8,20.84,2.11,1.47,2],[-89,-16,20.84,2.11,1.47,2],[-89,-11.8,20.84,2.11,1.47,2],[-97,-16,20.84,2.11,1.47,2],[-97,-11.8,20.84,2.11,1.47,2],[-105,-16,20.84,2.11,1.47,2],[-105,-11.8,20.84,2.11,1.47,2],[-113,-16,20.84,2.11,1.47,2],[-113,-11.8,20.84,2.11,1.47,2],[-121,-16,20.84,2.11,1.47,2],[-121,-11.8,20.84,2.11,1.47,2],[-129,-16,20.84,2.11,1.47,2],[-129,-11.8,20.84,2.11,1.47,2],[-50,1,20.84,.455,2.81,2],[-53,1,20.84,.455,2.81,2],[-56,1,20.84,.455,2.81,2],[-60,1,20.84,.455,2.81,2],[-64,1,20.84,.455,2.81,2],[-68,1,20.84,.455,2.81,2],[-72,1,20.84,.455,2.81,2],[-76,1,20.84,.455,2.81,2],[-80,1,20.84,.455,2.81,2],[-84,1,20.84,.455,2.81,2],[-89,1,20.84,.455,2.81,2],[-94,1,20.84,.455,2.81,2],[-99,1,20.84,.455,2.81,2],[-104,1,20.84,.455,2.81,2],[-109,1,20.84,.455,2.81,2],[-114,1,20.84,.455,2.81,2],[-119,1,20.84,.455,2.81,2],[-124,1,20.84,.455,2.81,2],[-129,1,20.84,.455,2.81,2],[-134,1,20.84,.455,2.81,2],[-49,-8.7,20.84,.575,.575,2],[-57,-8.7,20.84,.575,.575,2],[-80,-8.7,20.84,.575,.575,2],[-96,-8.7,20.84,.575,.575,2],[-119,-8.7,20.84,.575,.575,2],[-49,-5,26,.31,.31,2],[-56,-5,26,.31,.31,2],[-73,-5,26,.31,.31,2],[-85,-5,26,.31,.31,2],[-97,-5,26,.31,.31,2],[-109,-5,26,.31,.31,2],[-121,-5,26,.31,.31,2],[-133,-5,26,.31,.31,2],[-50,1,26.04,.455,2.81,2],[-53,1,26.04,.455,2.81,2],[-56,1,26.04,.455,2.81,2],[-60,1,26.04,.455,2.81,2],[-64,1,26.04,.455,2.81,2],[-68,1,26.04,.455,2.81,2],[-72,1,26.04,.455,2.81,2],[-76,1,26.04,.455,2.81,2],[-80,1,26.04,.455,2.81,2],[-84,1,26.04,.455,2.81,2],[-89,1,26.04,.455,2.81,2],[-94,1,26.04,.455,2.81,2],[-99,1,26.04,.455,2.81,2],[-104,1,26.04,.455,2.81,2],[-109,1,26.04,.455,2.81,2],[-114,1,26.04,.455,2.81,2],[-119,1,26.04,.455,2.81,2],[-124,1,26.04,.455,2.81,2],[-129,1,26.04,.455,2.81,2],[-134,1,26.04,.455,2.81,2],[-41,-169,-6.2,3.275,7.1,2],[-44,-169,-6.2,.24,7,7],[-22,-184.8,-6.2,.5,.5,11.5],[-34,-184.8,-6.2,.5,.5,11.5],[-46,-184.8,-6.2,.5,.5,11.5],[-58,-184.8,-6.2,.5,.5,11.5],[-70,-184.8,-6.2,.5,.5,11.5],[-82,-184.8,-6.2,.5,.5,11.5],[-94,-184.8,-6.2,.5,.5,11.5],[-106,-184.8,-6.2,.5,.5,11.5],[-118,-184.8,-6.2,.5,.5,11.5],[-130,-184.8,-6.2,.5,.5,11.5],[-142,-184.8,-6.2,.5,.5,11.5],[-154,-184.8,-6.2,.5,.5,11.5],[-166,-184.8,-6.2,.5,.5,11.5],[-178,-184.8,-6.2,.5,.5,11.5],[-30,-197,-.2,6.85,.16,5],[-36.86,-194,-.2,.11,3,4.75],[-34.7,-191,-.2,2.185,.06,3.41],[-25.3,-191,-.2,2.185,.06,3.41],[-30,-195,-.2,4,.65,2],[-30,-196,-6.2,6.85,.16,5],[-36.86,-193,-6.2,.11,3,4.75],[-34.7,-190,-6.2,2.185,.06,3.41],[-25.3,-190,-6.2,2.185,.06,3.41],[-30,-194,-6.2,4,.65,2],[-44,-197,-.2,6.85,.16,5],[-50.86,-194,-.2,.11,3,4.75],[-48.7,-191,-.2,2.185,.06,3.41],[-39.3,-191,-.2,2.185,.06,3.41],[-44,-195,-.2,4,.65,2],[-44,-196,-6.2,6.85,.16,5],[-50.86,-193,-6.2,.11,3,4.75],[-48.7,-190,-6.2,2.185,.06,3.41],[-39.3,-190,-6.2,2.185,.06,3.41],[-44,-194,-6.2,4,.65,2],[-66,-197,-.2,6.85,.16,5],[-72.86,-194,-.2,.11,3,4.75],[-70.7,-191,-.2,2.185,.06,3.41],[-61.3,-191,-.2,2.185,.06,3.41],[-66,-195,-.2,4,.65,2],[-66,-196,-6.2,6.85,.16,5],[-72.86,-193,-6.2,.11,3,4.75],[-70.7,-190,-6.2,2.185,.06,3.41],[-61.3,-190,-6.2,2.185,.06,3.41],[-66,-194,-6.2,4,.65,2],[-80,-197,-.2,6.85,.16,5],[-86.86,-194,-.2,.11,3,4.75],[-84.7,-191,-.2,2.185,.06,3.41],[-75.3,-191,-.2,2.185,.06,3.41],[-80,-195,-.2,4,.65,2],[-80,-196,-6.2,6.85,.16,5],[-86.86,-193,-6.2,.11,3,4.75],[-84.7,-190,-6.2,2.185,.06,3.41],[-75.3,-190,-6.2,2.185,.06,3.41],[-80,-194,-6.2,4,.65,2],[-94,-197,-.2,6.85,.16,5],[-100.86,-194,-.2,.11,3,4.75],[-98.7,-191,-.2,2.185,.06,3.41],[-89.3,-191,-.2,2.185,.06,3.41],[-94,-195,-.2,4,.65,2],[-108,-197,-.2,6.85,.16,5],[-114.86,-194,-.2,.11,3,4.75],[-112.7,-191,-.2,2.185,.06,3.41],[-103.3,-191,-.2,2.185,.06,3.41],[-108,-195,-.2,4,.65,2],[-122,-197,-.2,6.85,.16,5],[-128.86,-194,-.2,.11,3,4.75],[-126.7,-191,-.2,2.185,.06,3.41],[-117.3,-191,-.2,2.185,.06,3.41],[-122,-195,-.2,4,.65,2],[-122,-196,-6.2,6.85,.16,5],[-128.86,-193,-6.2,.11,3,4.75],[-126.7,-190,-6.2,2.185,.06,3.41],[-117.3,-190,-6.2,2.185,.06,3.41],[-122,-194,-6.2,4,.65,2],[-136,-197,-.2,6.85,.16,5],[-142.86,-194,-.2,.11,3,4.75],[-140.7,-191,-.2,2.185,.06,3.41],[-131.3,-191,-.2,2.185,.06,3.41],[-136,-195,-.2,4,.65,2],[-136,-196,-6.2,6.85,.16,5],[-142.86,-193,-6.2,.11,3,4.75],[-140.7,-190,-6.2,2.185,.06,3.41],[-131.3,-190,-6.2,2.185,.06,3.41],[-136,-194,-6.2,4,.65,2],[-150,-197,-.2,6.85,.16,5],[-156.86,-194,-.2,.11,3,4.75],[-154.7,-191,-.2,2.185,.06,3.41],[-145.3,-191,-.2,2.185,.06,3.41],[-150,-195,-.2,4,.65,2],[-164,-197,-.2,6.85,.16,5],[-170.86,-194,-.2,.11,3,4.75],[-168.7,-191,-.2,2.185,.06,3.41],[-159.3,-191,-.2,2.185,.06,3.41],[-164,-195,-.2,4,.65,2],[-164,-196,-6.2,6.85,.16,5],[-170.86,-193,-6.2,.11,3,4.75],[-168.7,-190,-6.2,2.185,.06,3.41],[-159.3,-190,-6.2,2.185,.06,3.41],[-164,-194,-6.2,4,.65,2],[-60,-177,-6.2,1.805,1.805,2],[-64,-178,-6.2,1.25,.695,2],[-60,-185.9,-.2,.575,.575,2],[-75,-177,-6.2,1.805,1.805,2],[-79,-178,-6.2,1.25,.695,2],[-75,-185.9,-.2,.575,.575,2],[-95,-177,-6.2,1.805,1.805,2],[-99,-178,-6.2,1.25,.695,2],[-110,-177,-6.2,1.805,1.805,2],[-114,-178,-6.2,1.25,.695,2],[-132,-177,-6.2,1.805,1.805,2],[-136,-178,-6.2,1.25,.695,2],[-132,-185.9,-.2,.575,.575,2],[-155,-177,-6.2,1.805,1.805,2],[-159,-178,-6.2,1.25,.695,2],[-155,-185.9,-.2,.575,.575,2],[-169,-177,-6.2,1.805,1.805,2],[-173,-178,-6.2,1.25,.695,2],[-169,-185.9,-.2,.575,.575,2],[-22,-153.2,-6.2,.5,.5,11.5],[-34,-153.2,-6.2,.5,.5,11.5],[-46,-153.2,-6.2,.5,.5,11.5],[-58,-153.2,-6.2,.5,.5,11.5],[-70,-153.2,-6.2,.5,.5,11.5],[-82,-153.2,-6.2,.5,.5,11.5],[-94,-153.2,-6.2,.5,.5,11.5],[-106,-153.2,-6.2,.5,.5,11.5],[-118,-153.2,-6.2,.5,.5,11.5],[-130,-153.2,-6.2,.5,.5,11.5],[-142,-153.2,-6.2,.5,.5,11.5],[-154,-153.2,-6.2,.5,.5,11.5],[-166,-153.2,-6.2,.5,.5,11.5],[-178,-153.2,-6.2,.5,.5,11.5],[-62,-144.5,-.2,1.25,.695,2],[-66,-144.5,-.2,1.25,.695,2],[-70,-144.5,-.2,1.25,.695,2],[-66,-142,-6.2,6.85,.16,5],[-72.86,-145,-6.2,.11,3,4.75],[-70.7,-148,-6.2,2.185,.06,3.41],[-61.3,-148,-6.2,2.185,.06,3.41],[-66,-144,-6.2,4,.65,2],[-80,-141,-.2,6.85,.16,5],[-86.86,-144,-.2,.11,3,4.75],[-84.7,-147,-.2,2.185,.06,3.41],[-75.3,-147,-.2,2.185,.06,3.41],[-80,-143,-.2,4,.65,2],[-80,-142,-6.2,6.85,.16,5],[-86.86,-145,-6.2,.11,3,4.75],[-84.7,-148,-6.2,2.185,.06,3.41],[-75.3,-148,-6.2,2.185,.06,3.41],[-80,-144,-6.2,4,.65,2],[-94,-141,-.2,6.85,.16,5],[-100.86,-144,-.2,.11,3,4.75],[-98.7,-147,-.2,2.185,.06,3.41],[-89.3,-147,-.2,2.185,.06,3.41],[-94,-143,-.2,4,.65,2],[-104,-144.5,-.2,1.25,.695,2],[-108,-144.5,-.2,1.25,.695,2],[-112,-144.5,-.2,1.25,.695,2],[-122,-141,-.2,6.85,.16,5],[-128.86,-144,-.2,.11,3,4.75],[-126.7,-147,-.2,2.185,.06,3.41],[-117.3,-147,-.2,2.185,.06,3.41],[-122,-143,-.2,4,.65,2],[-122,-142,-6.2,6.85,.16,5],[-128.86,-145,-6.2,.11,3,4.75],[-126.7,-148,-6.2,2.185,.06,3.41],[-117.3,-148,-6.2,2.185,.06,3.41],[-122,-144,-6.2,4,.65,2],[-136,-141,-.2,6.85,.16,5],[-142.86,-144,-.2,.11,3,4.75],[-140.7,-147,-.2,2.185,.06,3.41],[-131.3,-147,-.2,2.185,.06,3.41],[-136,-143,-.2,4,.65,2],[-136,-142,-6.2,6.85,.16,5],[-142.86,-145,-6.2,.11,3,4.75],[-140.7,-148,-6.2,2.185,.06,3.41],[-131.3,-148,-6.2,2.185,.06,3.41],[-136,-144,-6.2,4,.65,2],[-146,-144.5,-.2,1.25,.695,2],[-150,-144.5,-.2,1.25,.695,2],[-154,-144.5,-.2,1.25,.695,2],[-164,-141,-.2,6.85,.16,5],[-170.86,-144,-.2,.11,3,4.75],[-168.7,-147,-.2,2.185,.06,3.41],[-159.3,-147,-.2,2.185,.06,3.41],[-164,-143,-.2,4,.65,2],[-164,-142,-6.2,6.85,.16,5],[-170.86,-145,-6.2,.11,3,4.75],[-168.7,-148,-6.2,2.185,.06,3.41],[-159.3,-148,-6.2,2.185,.06,3.41],[-164,-144,-6.2,4,.65,2],[-60,-161,-6.2,1.805,1.805,2],[-64,-160,-6.2,1.25,.695,2],[-60,-152.1,-.2,.575,.575,2],[-75,-161,-6.2,1.805,1.805,2],[-79,-160,-6.2,1.25,.695,2],[-75,-152.1,-.2,.575,.575,2],[-95,-161,-6.2,1.805,1.805,2],[-99,-160,-6.2,1.25,.695,2],[-110,-161,-6.2,1.805,1.805,2],[-114,-160,-6.2,1.25,.695,2],[-132,-161,-6.2,1.805,1.805,2],[-136,-160,-6.2,1.25,.695,2],[-132,-152.1,-.2,.575,.575,2],[-155,-161,-6.2,1.805,1.805,2],[-159,-160,-6.2,1.25,.695,2],[-155,-152.1,-.2,.575,.575,2],[-169,-161,-6.2,1.805,1.805,2],[-173,-160,-6.2,1.25,.695,2],[-169,-152.1,-.2,.575,.575,2],[-22,-134,-6.2,.345,.345,11],[-22,-202,-6.2,.345,.345,11],[-22,-218,-6.2,.345,.345,11],[-37,-134,-6.2,.345,.345,11],[-37,-202,-6.2,.345,.345,11],[-37,-218,-6.2,.345,.345,11],[-86,-121,-6.2,.345,.345,11],[-86,-134,-6.2,.345,.345,11],[-86,-202,-6.2,.345,.345,11],[-86,-218,-6.2,.345,.345,11],[-105,-121,-6.2,.345,.345,11],[-105,-134,-6.2,.345,.345,11],[-105,-202,-6.2,.345,.345,11],[-105,-218,-6.2,.345,.345,11],[-124,-121,-6.2,.345,.345,11],[-124,-134,-6.2,.345,.345,11],[-124,-202,-6.2,.345,.345,11],[-124,-218,-6.2,.345,.345,11],[-145,-121,-6.2,.345,.345,11],[-145,-134,-6.2,.345,.345,11],[-145,-202,-6.2,.345,.345,11],[-145,-218,-6.2,.345,.345,11],[-166,-121,-6.2,.345,.345,11],[-166,-134,-6.2,.345,.345,11],[-166,-202,-6.2,.345,.345,11],[-166,-218,-6.2,.345,.345,11],[-23,-206,-6.2,.455,2.81,2],[-23,-216,-6.2,.455,2.81,2],[-27,-206,-6.2,.455,2.81,2],[-27,-216,-6.2,.455,2.81,2],[-31,-206,-6.2,.455,2.81,2],[-31,-216,-6.2,.455,2.81,2],[-38,-206,-6.2,.455,2.81,2],[-38,-216,-6.2,.455,2.81,2],[-42,-206,-6.2,.455,2.81,2],[-42,-216,-6.2,.455,2.81,2],[-60,-130,-6.2,.455,2.81,2],[-60,-206,-6.2,.455,2.81,2],[-60,-216,-6.2,.455,2.81,2],[-88,-130,-6.2,.455,2.81,2],[-88,-206,-6.2,.455,2.81,2],[-88,-216,-6.2,.455,2.81,2],[-92,-130,-6.2,.455,2.81,2],[-92,-206,-6.2,.455,2.81,2],[-92,-216,-6.2,.455,2.81,2],[-96,-130,-6.2,.455,2.81,2],[-96,-206,-6.2,.455,2.81,2],[-96,-216,-6.2,.455,2.81,2],[-100,-130,-6.2,.455,2.81,2],[-100,-206,-6.2,.455,2.81,2],[-100,-216,-6.2,.455,2.81,2],[-104,-130,-6.2,.455,2.81,2],[-104,-206,-6.2,.455,2.81,2],[-104,-216,-6.2,.455,2.81,2],[-122,-130,-6.2,.455,2.81,2],[-122,-206,-6.2,.455,2.81,2],[-122,-216,-6.2,.455,2.81,2],[-126,-130,-6.2,.455,2.81,2],[-126,-206,-6.2,.455,2.81,2],[-126,-216,-6.2,.455,2.81,2],[-130,-130,-6.2,.455,2.81,2],[-130,-206,-6.2,.455,2.81,2],[-130,-216,-6.2,.455,2.81,2],[-145,-130,-6.2,.455,2.81,2],[-145,-206,-6.2,.455,2.81,2],[-145,-216,-6.2,.455,2.81,2],[-149,-130,-6.2,.455,2.81,2],[-149,-206,-6.2,.455,2.81,2],[-149,-216,-6.2,.455,2.81,2],[-153,-130,-6.2,.455,2.81,2],[-153,-206,-6.2,.455,2.81,2],[-153,-216,-6.2,.455,2.81,2],[-157,-130,-6.2,.455,2.81,2],[-157,-206,-6.2,.455,2.81,2],[-157,-216,-6.2,.455,2.81,2],[-165,-130,-6.2,.455,2.81,2],[-165,-206,-6.2,.455,2.81,2],[-165,-216,-6.2,.455,2.81,2],[-169,-130,-6.2,.455,2.81,2],[-169,-206,-6.2,.455,2.81,2],[-169,-216,-6.2,.455,2.81,2],[-173,-130,-6.2,.455,2.81,2],[-173,-206,-6.2,.455,2.81,2],[-173,-216,-6.2,.455,2.81,2],[-22,-211,-6.2,1.805,1.805,2],[-39,-211,-6.2,1.805,1.805,2],[-62,-211,-6.2,1.805,1.805,2],[-81,-211,-6.2,1.805,1.805,2],[-102,-211,-6.2,1.805,1.805,2],[-126,-211,-6.2,1.805,1.805,2],[-150,-211,-6.2,1.805,1.805,2],[-174,-211,-6.2,1.805,1.805,2],[-91,-121,-6.2,1.805,1.805,2],[-87,-120,-6.2,1.25,.695,2],[-95,-120,-6.2,1.25,.695,2],[-112,-121,-6.2,1.805,1.805,2],[-108,-120,-6.2,1.25,.695,2],[-116,-120,-6.2,1.25,.695,2],[-131,-121,-6.2,1.805,1.805,2],[-127,-120,-6.2,1.25,.695,2],[-135,-120,-6.2,1.25,.695,2],[-151,-121,-6.2,1.805,1.805,2],[-147,-120,-6.2,1.25,.695,2],[-155,-120,-6.2,1.25,.695,2],[-167,-121,-6.2,1.805,1.805,2],[-163,-120,-6.2,1.25,.695,2],[-171,-120,-6.2,1.25,.695,2],[-62,-173,-6.2,.405,2.13,2],[-64.16,-173,-6.2,.405,2.13,2],[-66.32,-173,-6.2,.405,2.13,2],[-62,-165,-6.2,.405,2.13,2],[-64.16,-165,-6.2,.405,2.13,2],[-66.32,-165,-6.2,.405,2.13,2],[-72,-173,-6.2,.405,2.13,2],[-74.16,-173,-6.2,.405,2.13,2],[-76.32,-173,-6.2,.405,2.13,2],[-72,-165,-6.2,.405,2.13,2],[-74.16,-165,-6.2,.405,2.13,2],[-76.32,-165,-6.2,.405,2.13,2],[-82,-173,-6.2,.405,2.13,2],[-84.16,-173,-6.2,.405,2.13,2],[-86.32,-173,-6.2,.405,2.13,2],[-82,-165,-6.2,.405,2.13,2],[-84.16,-165,-6.2,.405,2.13,2],[-86.32,-165,-6.2,.405,2.13,2],[-96,-173,-6.2,.405,2.13,2],[-98.16,-173,-6.2,.405,2.13,2],[-100.32,-173,-6.2,.405,2.13,2],[-96,-165,-6.2,.405,2.13,2],[-98.16,-165,-6.2,.405,2.13,2],[-100.32,-165,-6.2,.405,2.13,2],[-106,-173,-6.2,.405,2.13,2],[-108.16,-173,-6.2,.405,2.13,2],[-110.32,-173,-6.2,.405,2.13,2],[-106,-165,-6.2,.405,2.13,2],[-108.16,-165,-6.2,.405,2.13,2],[-110.32,-165,-6.2,.405,2.13,2],[-121,-173,-6.2,.405,2.13,2],[-123.16,-173,-6.2,.405,2.13,2],[-125.32,-173,-6.2,.405,2.13,2],[-121,-165,-6.2,.405,2.13,2],[-123.16,-165,-6.2,.405,2.13,2],[-125.32,-165,-6.2,.405,2.13,2],[-131,-173,-6.2,.405,2.13,2],[-133.16,-173,-6.2,.405,2.13,2],[-135.32,-173,-6.2,.405,2.13,2],[-131,-165,-6.2,.405,2.13,2],[-133.16,-165,-6.2,.405,2.13,2],[-135.32,-165,-6.2,.405,2.13,2],[-151,-173,-6.2,.405,2.13,2],[-153.16,-173,-6.2,.405,2.13,2],[-155.32,-173,-6.2,.405,2.13,2],[-151,-165,-6.2,.405,2.13,2],[-153.16,-165,-6.2,.405,2.13,2],[-155.32,-165,-6.2,.405,2.13,2],[-161,-173,-6.2,.405,2.13,2],[-163.16,-173,-6.2,.405,2.13,2],[-165.32,-173,-6.2,.405,2.13,2],[-161,-165,-6.2,.405,2.13,2],[-163.16,-165,-6.2,.405,2.13,2],[-165.32,-165,-6.2,.405,2.13,2],[-171,-173,-6.2,.405,2.13,2],[-173.16,-173,-6.2,.405,2.13,2],[-175.32,-173,-6.2,.405,2.13,2],[-171,-165,-6.2,.405,2.13,2],[-173.16,-165,-6.2,.405,2.13,2],[-175.32,-165,-6.2,.405,2.13,2],[41,-169,-6.2,3.275,7.1,2],[44,-169,-6.2,.24,7,7],[22,-184.8,-6.2,.5,.5,11.5],[34,-184.8,-6.2,.5,.5,11.5],[46,-184.8,-6.2,.5,.5,11.5],[58,-184.8,-6.2,.5,.5,11.5],[70,-184.8,-6.2,.5,.5,11.5],[82,-184.8,-6.2,.5,.5,11.5],[94,-184.8,-6.2,.5,.5,11.5],[106,-184.8,-6.2,.5,.5,11.5],[118,-184.8,-6.2,.5,.5,11.5],[130,-184.8,-6.2,.5,.5,11.5],[142,-184.8,-6.2,.5,.5,11.5],[154,-184.8,-6.2,.5,.5,11.5],[166,-184.8,-6.2,.5,.5,11.5],[178,-184.8,-6.2,.5,.5,11.5],[30,-197,-.2,6.85,.16,5],[23.14,-194,-.2,.11,3,4.75],[25.3,-191,-.2,2.185,.06,3.41],[34.7,-191,-.2,2.185,.06,3.41],[30,-195,-.2,4,.65,2],[30,-196,-6.2,6.85,.16,5],[23.14,-193,-6.2,.11,3,4.75],[25.3,-190,-6.2,2.185,.06,3.41],[34.7,-190,-6.2,2.185,.06,3.41],[30,-194,-6.2,4,.65,2],[44,-197,-.2,6.85,.16,5],[37.14,-194,-.2,.11,3,4.75],[39.3,-191,-.2,2.185,.06,3.41],[48.7,-191,-.2,2.185,.06,3.41],[44,-195,-.2,4,.65,2],[44,-196,-6.2,6.85,.16,5],[37.14,-193,-6.2,.11,3,4.75],[39.3,-190,-6.2,2.185,.06,3.41],[48.7,-190,-6.2,2.185,.06,3.41],[44,-194,-6.2,4,.65,2],[66,-197,-.2,6.85,.16,5],[59.14,-194,-.2,.11,3,4.75],[61.3,-191,-.2,2.185,.06,3.41],[70.7,-191,-.2,2.185,.06,3.41],[66,-195,-.2,4,.65,2],[66,-196,-6.2,6.85,.16,5],[59.14,-193,-6.2,.11,3,4.75],[61.3,-190,-6.2,2.185,.06,3.41],[70.7,-190,-6.2,2.185,.06,3.41],[66,-194,-6.2,4,.65,2],[80,-197,-.2,6.85,.16,5],[73.14,-194,-.2,.11,3,4.75],[75.3,-191,-.2,2.185,.06,3.41],[84.7,-191,-.2,2.185,.06,3.41],[80,-195,-.2,4,.65,2],[80,-196,-6.2,6.85,.16,5],[73.14,-193,-6.2,.11,3,4.75],[75.3,-190,-6.2,2.185,.06,3.41],[84.7,-190,-6.2,2.185,.06,3.41],[80,-194,-6.2,4,.65,2],[94,-197,-.2,6.85,.16,5],[87.14,-194,-.2,.11,3,4.75],[89.3,-191,-.2,2.185,.06,3.41],[98.7,-191,-.2,2.185,.06,3.41],[94,-195,-.2,4,.65,2],[108,-197,-.2,6.85,.16,5],[101.14,-194,-.2,.11,3,4.75],[103.3,-191,-.2,2.185,.06,3.41],[112.7,-191,-.2,2.185,.06,3.41],[108,-195,-.2,4,.65,2],[122,-197,-.2,6.85,.16,5],[115.14,-194,-.2,.11,3,4.75],[117.3,-191,-.2,2.185,.06,3.41],[126.7,-191,-.2,2.185,.06,3.41],[122,-195,-.2,4,.65,2],[122,-196,-6.2,6.85,.16,5],[115.14,-193,-6.2,.11,3,4.75],[117.3,-190,-6.2,2.185,.06,3.41],[126.7,-190,-6.2,2.185,.06,3.41],[122,-194,-6.2,4,.65,2],[136,-197,-.2,6.85,.16,5],[129.14,-194,-.2,.11,3,4.75],[131.3,-191,-.2,2.185,.06,3.41],[140.7,-191,-.2,2.185,.06,3.41],[136,-195,-.2,4,.65,2],[136,-196,-6.2,6.85,.16,5],[129.14,-193,-6.2,.11,3,4.75],[131.3,-190,-6.2,2.185,.06,3.41],[140.7,-190,-6.2,2.185,.06,3.41],[136,-194,-6.2,4,.65,2],[150,-197,-.2,6.85,.16,5],[143.14,-194,-.2,.11,3,4.75],[145.3,-191,-.2,2.185,.06,3.41],[154.7,-191,-.2,2.185,.06,3.41],[150,-195,-.2,4,.65,2],[164,-197,-.2,6.85,.16,5],[157.14,-194,-.2,.11,3,4.75],[159.3,-191,-.2,2.185,.06,3.41],[168.7,-191,-.2,2.185,.06,3.41],[164,-195,-.2,4,.65,2],[164,-196,-6.2,6.85,.16,5],[157.14,-193,-6.2,.11,3,4.75],[159.3,-190,-6.2,2.185,.06,3.41],[168.7,-190,-6.2,2.185,.06,3.41],[164,-194,-6.2,4,.65,2],[60,-177,-6.2,1.805,1.805,2],[64,-178,-6.2,1.25,.695,2],[60,-185.9,-.2,.575,.575,2],[75,-177,-6.2,1.805,1.805,2],[79,-178,-6.2,1.25,.695,2],[75,-185.9,-.2,.575,.575,2],[132,-177,-6.2,1.805,1.805,2],[136,-178,-6.2,1.25,.695,2],[132,-185.9,-.2,.575,.575,2],[155,-177,-6.2,1.805,1.805,2],[159,-178,-6.2,1.25,.695,2],[155,-185.9,-.2,.575,.575,2],[169,-177,-6.2,1.805,1.805,2],[173,-178,-6.2,1.25,.695,2],[169,-185.9,-.2,.575,.575,2],[22,-153.2,-6.2,.5,.5,11.5],[34,-153.2,-6.2,.5,.5,11.5],[46,-153.2,-6.2,.5,.5,11.5],[58,-153.2,-6.2,.5,.5,11.5],[70,-153.2,-6.2,.5,.5,11.5],[82,-153.2,-6.2,.5,.5,11.5],[94,-153.2,-6.2,.5,.5,11.5],[106,-153.2,-6.2,.5,.5,11.5],[118,-153.2,-6.2,.5,.5,11.5],[130,-153.2,-6.2,.5,.5,11.5],[142,-153.2,-6.2,.5,.5,11.5],[154,-153.2,-6.2,.5,.5,11.5],[166,-153.2,-6.2,.5,.5,11.5],[178,-153.2,-6.2,.5,.5,11.5],[62,-144.5,-.2,1.25,.695,2],[66,-144.5,-.2,1.25,.695,2],[70,-144.5,-.2,1.25,.695,2],[66,-142,-6.2,6.85,.16,5],[59.14,-145,-6.2,.11,3,4.75],[61.3,-148,-6.2,2.185,.06,3.41],[70.7,-148,-6.2,2.185,.06,3.41],[66,-144,-6.2,4,.65,2],[80,-141,-.2,6.85,.16,5],[73.14,-144,-.2,.11,3,4.75],[75.3,-147,-.2,2.185,.06,3.41],[84.7,-147,-.2,2.185,.06,3.41],[80,-143,-.2,4,.65,2],[80,-142,-6.2,6.85,.16,5],[73.14,-145,-6.2,.11,3,4.75],[75.3,-148,-6.2,2.185,.06,3.41],[84.7,-148,-6.2,2.185,.06,3.41],[80,-144,-6.2,4,.65,2],[94,-141,-.2,6.85,.16,5],[87.14,-144,-.2,.11,3,4.75],[89.3,-147,-.2,2.185,.06,3.41],[98.7,-147,-.2,2.185,.06,3.41],[94,-143,-.2,4,.65,2],[104,-144.5,-.2,1.25,.695,2],[108,-144.5,-.2,1.25,.695,2],[112,-144.5,-.2,1.25,.695,2],[122,-141,-.2,6.85,.16,5],[115.14,-144,-.2,.11,3,4.75],[117.3,-147,-.2,2.185,.06,3.41],[126.7,-147,-.2,2.185,.06,3.41],[122,-143,-.2,4,.65,2],[122,-142,-6.2,6.85,.16,5],[115.14,-145,-6.2,.11,3,4.75],[117.3,-148,-6.2,2.185,.06,3.41],[126.7,-148,-6.2,2.185,.06,3.41],[122,-144,-6.2,4,.65,2],[136,-141,-.2,6.85,.16,5],[129.14,-144,-.2,.11,3,4.75],[131.3,-147,-.2,2.185,.06,3.41],[140.7,-147,-.2,2.185,.06,3.41],[136,-143,-.2,4,.65,2],[136,-142,-6.2,6.85,.16,5],[129.14,-145,-6.2,.11,3,4.75],[131.3,-148,-6.2,2.185,.06,3.41],[140.7,-148,-6.2,2.185,.06,3.41],[136,-144,-6.2,4,.65,2],[146,-144.5,-.2,1.25,.695,2],[150,-144.5,-.2,1.25,.695,2],[154,-144.5,-.2,1.25,.695,2],[164,-141,-.2,6.85,.16,5],[157.14,-144,-.2,.11,3,4.75],[159.3,-147,-.2,2.185,.06,3.41],[168.7,-147,-.2,2.185,.06,3.41],[164,-143,-.2,4,.65,2],[164,-142,-6.2,6.85,.16,5],[157.14,-145,-6.2,.11,3,4.75],[159.3,-148,-6.2,2.185,.06,3.41],[168.7,-148,-6.2,2.185,.06,3.41],[164,-144,-6.2,4,.65,2],[60,-161,-6.2,1.805,1.805,2],[64,-160,-6.2,1.25,.695,2],[60,-152.1,-.2,.575,.575,2],[75,-161,-6.2,1.805,1.805,2],[79,-160,-6.2,1.25,.695,2],[75,-152.1,-.2,.575,.575,2],[132,-161,-6.2,1.805,1.805,2],[136,-160,-6.2,1.25,.695,2],[132,-152.1,-.2,.575,.575,2],[155,-161,-6.2,1.805,1.805,2],[159,-160,-6.2,1.25,.695,2],[155,-152.1,-.2,.575,.575,2],[169,-161,-6.2,1.805,1.805,2],[173,-160,-6.2,1.25,.695,2],[169,-152.1,-.2,.575,.575,2],[22,-134,-6.2,.345,.345,11],[22,-202,-6.2,.345,.345,11],[22,-218,-6.2,.345,.345,11],[37,-134,-6.2,.345,.345,11],[37,-202,-6.2,.345,.345,11],[37,-218,-6.2,.345,.345,11],[86,-121,-6.2,.345,.345,11],[86,-134,-6.2,.345,.345,11],[86,-202,-6.2,.345,.345,11],[86,-218,-6.2,.345,.345,11],[105,-121,-6.2,.345,.345,11],[105,-134,-6.2,.345,.345,11],[105,-202,-6.2,.345,.345,11],[105,-218,-6.2,.345,.345,11],[124,-121,-6.2,.345,.345,11],[124,-134,-6.2,.345,.345,11],[124,-202,-6.2,.345,.345,11],[124,-218,-6.2,.345,.345,11],[145,-121,-6.2,.345,.345,11],[145,-134,-6.2,.345,.345,11],[145,-202,-6.2,.345,.345,11],[145,-218,-6.2,.345,.345,11],[166,-121,-6.2,.345,.345,11],[166,-134,-6.2,.345,.345,11],[166,-202,-6.2,.345,.345,11],[166,-218,-6.2,.345,.345,11],[23,-206,-6.2,.455,2.81,2],[23,-216,-6.2,.455,2.81,2],[27,-206,-6.2,.455,2.81,2],[27,-216,-6.2,.455,2.81,2],[31,-206,-6.2,.455,2.81,2],[31,-216,-6.2,.455,2.81,2],[38,-206,-6.2,.455,2.81,2],[38,-216,-6.2,.455,2.81,2],[42,-206,-6.2,.455,2.81,2],[42,-216,-6.2,.455,2.81,2],[60,-130,-6.2,.455,2.81,2],[60,-206,-6.2,.455,2.81,2],[60,-216,-6.2,.455,2.81,2],[88,-130,-6.2,.455,2.81,2],[88,-206,-6.2,.455,2.81,2],[88,-216,-6.2,.455,2.81,2],[92,-130,-6.2,.455,2.81,2],[92,-206,-6.2,.455,2.81,2],[92,-216,-6.2,.455,2.81,2],[96,-130,-6.2,.455,2.81,2],[96,-206,-6.2,.455,2.81,2],[96,-216,-6.2,.455,2.81,2],[100,-130,-6.2,.455,2.81,2],[100,-206,-6.2,.455,2.81,2],[100,-216,-6.2,.455,2.81,2],[104,-130,-6.2,.455,2.81,2],[104,-206,-6.2,.455,2.81,2],[104,-216,-6.2,.455,2.81,2],[122,-130,-6.2,.455,2.81,2],[122,-206,-6.2,.455,2.81,2],[122,-216,-6.2,.455,2.81,2],[126,-130,-6.2,.455,2.81,2],[126,-206,-6.2,.455,2.81,2],[126,-216,-6.2,.455,2.81,2],[130,-130,-6.2,.455,2.81,2],[130,-206,-6.2,.455,2.81,2],[130,-216,-6.2,.455,2.81,2],[145,-130,-6.2,.455,2.81,2],[145,-206,-6.2,.455,2.81,2],[145,-216,-6.2,.455,2.81,2],[149,-130,-6.2,.455,2.81,2],[149,-206,-6.2,.455,2.81,2],[149,-216,-6.2,.455,2.81,2],[153,-130,-6.2,.455,2.81,2],[153,-206,-6.2,.455,2.81,2],[153,-216,-6.2,.455,2.81,2],[157,-130,-6.2,.455,2.81,2],[157,-206,-6.2,.455,2.81,2],[157,-216,-6.2,.455,2.81,2],[165,-130,-6.2,.455,2.81,2],[165,-206,-6.2,.455,2.81,2],[165,-216,-6.2,.455,2.81,2],[169,-130,-6.2,.455,2.81,2],[169,-206,-6.2,.455,2.81,2],[169,-216,-6.2,.455,2.81,2],[173,-130,-6.2,.455,2.81,2],[173,-206,-6.2,.455,2.81,2],[173,-216,-6.2,.455,2.81,2],[22,-211,-6.2,1.805,1.805,2],[39,-211,-6.2,1.805,1.805,2],[62,-211,-6.2,1.805,1.805,2],[81,-211,-6.2,1.805,1.805,2],[102,-211,-6.2,1.805,1.805,2],[126,-211,-6.2,1.805,1.805,2],[150,-211,-6.2,1.805,1.805,2],[174,-211,-6.2,1.805,1.805,2],[91,-121,-6.2,1.805,1.805,2],[87,-120,-6.2,1.25,.695,2],[95,-120,-6.2,1.25,.695,2],[112,-121,-6.2,1.805,1.805,2],[108,-120,-6.2,1.25,.695,2],[116,-120,-6.2,1.25,.695,2],[131,-121,-6.2,1.805,1.805,2],[127,-120,-6.2,1.25,.695,2],[135,-120,-6.2,1.25,.695,2],[151,-121,-6.2,1.805,1.805,2],[147,-120,-6.2,1.25,.695,2],[155,-120,-6.2,1.25,.695,2],[167,-121,-6.2,1.805,1.805,2],[163,-120,-6.2,1.25,.695,2],[171,-120,-6.2,1.25,.695,2],[62,-173,-6.2,.405,2.13,2],[64.16,-173,-6.2,.405,2.13,2],[66.32,-173,-6.2,.405,2.13,2],[62,-165,-6.2,.405,2.13,2],[64.16,-165,-6.2,.405,2.13,2],[66.32,-165,-6.2,.405,2.13,2],[72,-173,-6.2,.405,2.13,2],[74.16,-173,-6.2,.405,2.13,2],[76.32,-173,-6.2,.405,2.13,2],[72,-165,-6.2,.405,2.13,2],[74.16,-165,-6.2,.405,2.13,2],[76.32,-165,-6.2,.405,2.13,2],[121,-173,-6.2,.405,2.13,2],[123.16,-173,-6.2,.405,2.13,2],[125.32,-173,-6.2,.405,2.13,2],[121,-165,-6.2,.405,2.13,2],[123.16,-165,-6.2,.405,2.13,2],[125.32,-165,-6.2,.405,2.13,2],[131,-173,-6.2,.405,2.13,2],[133.16,-173,-6.2,.405,2.13,2],[135.32,-173,-6.2,.405,2.13,2],[131,-165,-6.2,.405,2.13,2],[133.16,-165,-6.2,.405,2.13,2],[135.32,-165,-6.2,.405,2.13,2],[151,-173,-6.2,.405,2.13,2],[153.16,-173,-6.2,.405,2.13,2],[155.32,-173,-6.2,.405,2.13,2],[151,-165,-6.2,.405,2.13,2],[153.16,-165,-6.2,.405,2.13,2],[155.32,-165,-6.2,.405,2.13,2],[161,-173,-6.2,.405,2.13,2],[163.16,-173,-6.2,.405,2.13,2],[165.32,-173,-6.2,.405,2.13,2],[161,-165,-6.2,.405,2.13,2],[163.16,-165,-6.2,.405,2.13,2],[165.32,-165,-6.2,.405,2.13,2],[171,-173,-6.2,.405,2.13,2],[173.16,-173,-6.2,.405,2.13,2],[175.32,-173,-6.2,.405,2.13,2],[171,-165,-6.2,.405,2.13,2],[173.16,-165,-6.2,.405,2.13,2],[175.32,-165,-6.2,.405,2.13,2],[65,-143,-11.6,3,2.605,4],[65,-156,-11.6,3,2.605,4],[65,-184,-11.6,3,2.605,4],[65,-196,-11.6,3,2.605,4],[74,-143,-11.6,3,2.605,4],[74,-156,-11.6,3,2.605,4],[74,-184,-11.6,3,2.605,4],[74,-196,-11.6,3,2.605,4],[83,-143,-11.6,3,2.605,4],[83,-156,-11.6,3,2.605,4],[83,-184,-11.6,3,2.605,4],[83,-196,-11.6,3,2.605,4],[118,-143,-11.6,3,2.605,4],[118,-156,-11.6,3,2.605,4],[118,-184,-11.6,3,2.605,4],[118,-196,-11.6,3,2.605,4],[127,-143,-11.6,3,2.605,4],[127,-156,-11.6,3,2.605,4],[127,-184,-11.6,3,2.605,4],[127,-196,-11.6,3,2.605,4],[137,-143,-11.6,3,2.605,4],[137,-156,-11.6,3,2.605,4],[137,-184,-11.6,3,2.605,4],[137,-196,-11.6,3,2.605,4],[70,-164,-11.6,1.805,1.805,2],[70,-175,-11.6,1.805,1.805,2],[78,-164,-11.6,1.805,1.805,2],[78,-175,-11.6,1.805,1.805,2],[86,-164,-11.6,1.805,1.805,2],[86,-175,-11.6,1.805,1.805,2],[117,-164,-11.6,1.805,1.805,2],[117,-175,-11.6,1.805,1.805,2],[128,-164,-11.6,1.805,1.805,2],[128,-175,-11.6,1.805,1.805,2],[137,-164,-11.6,1.805,1.805,2],[137,-175,-11.6,1.805,1.805,2],[70,-151,-11.6,.5,.5,5],[70,-181,-11.6,.5,.5,5],[82,-151,-11.6,.5,.5,5],[82,-181,-11.6,.5,.5,5],[118,-151,-11.6,.5,.5,5],[118,-181,-11.6,.5,.5,5],[130,-151,-11.6,.5,.5,5],[130,-181,-11.6,.5,.5,5],[142,-151,-11.6,.5,.5,5],[142,-181,-11.6,.5,.5,5],[-43,-137,-6.2,2.15,.75,2],[-40.07,-137,-6.2,.575,.575,2],[-43,-198,-6.2,2.15,.75,2],[-40.07,-198,-6.2,.575,.575,2],[-61,-137,-6.2,2.15,.75,2],[-58.07,-137,-6.2,.575,.575,2],[-61,-198,-6.2,2.15,.75,2],[-58.07,-198,-6.2,.575,.575,2],[-59,-184,-.2,1.5,.34,2],[-84,-184,-.2,1.5,.34,2],[-110,-184,-.2,1.5,.34,2],[-130,-184,-.2,1.5,.34,2],[-150,-184,-.2,1.5,.34,2],[-177,-184,-.2,1.5,.34,2],[-59,-154,-.2,1.5,.34,2],[-84,-154,-.2,1.5,.34,2],[-110,-154,-.2,1.5,.34,2],[-130,-154,-.2,1.5,.34,2],[-150,-154,-.2,1.5,.34,2],[-177,-154,-.2,1.5,.34,2],[43,-137,-6.2,2.15,.75,2],[40.07,-137,-6.2,.575,.575,2],[43,-198,-6.2,2.15,.75,2],[40.07,-198,-6.2,.575,.575,2],[61,-137,-6.2,2.15,.75,2],[58.07,-137,-6.2,.575,.575,2],[61,-198,-6.2,2.15,.75,2],[58.07,-198,-6.2,.575,.575,2],[59,-184,-.2,1.5,.34,2],[84,-184,-.2,1.5,.34,2],[110,-184,-.2,1.5,.34,2],[130,-184,-.2,1.5,.34,2],[150,-184,-.2,1.5,.34,2],[177,-184,-.2,1.5,.34,2],[59,-154,-.2,1.5,.34,2],[84,-154,-.2,1.5,.34,2],[110,-154,-.2,1.5,.34,2],[130,-154,-.2,1.5,.34,2],[150,-154,-.2,1.5,.34,2],[177,-154,-.2,1.5,.34,2],[77,-165,-11.6,1.7,1.7,2],[85,-174,-11.6,1.7,1.7,2],[109,-189,-11.6,1.7,1.7,2],[126,-166,-11.6,1.7,1.7,2],[-174,-215,5.8,.5,.5,2],[-162,-215,5.8,.5,.5,2],[-150,-215,5.8,.5,.5,2],[-138,-215,5.8,.5,.5,2],[-126,-215,5.8,.5,.5,2],[-114,-215,5.8,.5,.5,2],[-102,-215,5.8,.5,.5,2],[-90,-215,5.8,.5,.5,2],[-78,-215,5.8,.5,.5,2],[-66,-215,5.8,.5,.5,2],[-54,-215,5.8,.5,.5,2],[-42,-215,5.8,.5,.5,2],[-30,-215,5.8,.5,.5,2],[-18,-215,5.8,.5,.5,2],[-6,-215,5.8,.5,.5,2],[6,-215,5.8,.5,.5,2],[18,-215,5.8,.5,.5,2],[30,-215,5.8,.5,.5,2],[42,-215,5.8,.5,.5,2],[54,-215,5.8,.5,.5,2],[66,-215,5.8,.5,.5,2],[78,-215,5.8,.5,.5,2],[90,-215,5.8,.5,.5,2],[102,-215,5.8,.5,.5,2],[114,-215,5.8,.5,.5,2],[126,-215,5.8,.5,.5,2],[138,-215,5.8,.5,.5,2],[150,-215,5.8,.5,.5,2],[162,-215,5.8,.5,.5,2],[174,-215,5.8,.5,.5,2],[-174,-190.75,5.8,.5,.5,2],[-162,-190.75,5.8,.5,.5,2],[-150,-190.75,5.8,.5,.5,2],[-138,-190.75,5.8,.5,.5,2],[-126,-190.75,5.8,.5,.5,2],[-114,-190.75,5.8,.5,.5,2],[-102,-190.75,5.8,.5,.5,2],[-90,-190.75,5.8,.5,.5,2],[-78,-190.75,5.8,.5,.5,2],[-66,-190.75,5.8,.5,.5,2],[-54,-190.75,5.8,.5,.5,2],[-42,-190.75,5.8,.5,.5,2],[-30,-190.75,5.8,.5,.5,2],[-18,-190.75,5.8,.5,.5,2],[-6,-190.75,5.8,.5,.5,2],[6,-190.75,5.8,.5,.5,2],[18,-190.75,5.8,.5,.5,2],[30,-190.75,5.8,.5,.5,2],[42,-190.75,5.8,.5,.5,2],[54,-190.75,5.8,.5,.5,2],[66,-190.75,5.8,.5,.5,2],[78,-190.75,5.8,.5,.5,2],[90,-190.75,5.8,.5,.5,2],[102,-190.75,5.8,.5,.5,2],[114,-190.75,5.8,.5,.5,2],[126,-190.75,5.8,.5,.5,2],[138,-190.75,5.8,.5,.5,2],[150,-190.75,5.8,.5,.5,2],[162,-190.75,5.8,.5,.5,2],[174,-190.75,5.8,.5,.5,2],[-174,-148.25,5.8,.5,.5,2],[-162,-148.25,5.8,.5,.5,2],[-150,-148.25,5.8,.5,.5,2],[-138,-148.25,5.8,.5,.5,2],[-126,-148.25,5.8,.5,.5,2],[-114,-148.25,5.8,.5,.5,2],[-102,-148.25,5.8,.5,.5,2],[-90,-148.25,5.8,.5,.5,2],[-78,-148.25,5.8,.5,.5,2],[-66,-148.25,5.8,.5,.5,2],[-54,-148.25,5.8,.5,.5,2],[-42,-148.25,5.8,.5,.5,2],[-6,-148.25,5.8,.5,.5,2],[6,-148.25,5.8,.5,.5,2],[42,-148.25,5.8,.5,.5,2],[54,-148.25,5.8,.5,.5,2],[66,-148.25,5.8,.5,.5,2],[78,-148.25,5.8,.5,.5,2],[90,-148.25,5.8,.5,.5,2],[102,-148.25,5.8,.5,.5,2],[114,-148.25,5.8,.5,.5,2],[126,-148.25,5.8,.5,.5,2],[138,-148.25,5.8,.5,.5,2],[150,-148.25,5.8,.5,.5,2],[162,-148.25,5.8,.5,.5,2],[174,-148.25,5.8,.5,.5,2],[-174,-124,5.8,.5,.5,2],[-162,-124,5.8,.5,.5,2],[-150,-124,5.8,.5,.5,2],[-138,-124,5.8,.5,.5,2],[-126,-124,5.8,.5,.5,2],[-114,-124,5.8,.5,.5,2],[-102,-124,5.8,.5,.5,2],[-90,-124,5.8,.5,.5,2],[-54,-124,5.8,.5,.5,2],[-42,-124,5.8,.5,.5,2],[-6,-124,5.8,.5,.5,2],[6,-124,5.8,.5,.5,2],[42,-124,5.8,.5,.5,2],[54,-124,5.8,.5,.5,2],[90,-124,5.8,.5,.5,2],[102,-124,5.8,.5,.5,2],[114,-124,5.8,.5,.5,2],[126,-124,5.8,.5,.5,2],[138,-124,5.8,.5,.5,2],[150,-124,5.8,.5,.5,2],[162,-124,5.8,.5,.5,2],[174,-124,5.8,.5,.5,2],[-32,-110,-6.2,.38,1.875,1.9],[-32,-101,-6.2,.38,1.875,1.9],[-14,-110,-6.2,.38,1.875,1.9],[-23,-110,-6.2,.38,1.875,1.9],[-24,-101,-6.2,.38,1.875,1.9],[32,-110,-6.2,.38,1.875,1.9],[32,-101,-6.2,.38,1.875,1.9],[14,-110,-6.2,.38,1.875,1.9],[23,-110,-6.2,.38,1.875,1.9],[24,-101,-6.2,.38,1.875,1.9],[-35,-74,-6.2,5.55,3.335,2],[-35,-94,-6.2,5.55,3.335,2],[-42,-105,-6.2,5.55,3.335,2],[-63,-74,-6.2,5.55,3.335,2],[-63,-94,-6.2,5.55,3.335,2],[-63,-105,-6.2,5.55,3.335,2],[-79,-74,-6.2,5.55,3.335,2],[-79,-94,-6.2,5.55,3.335,2],[-79,-105,-6.2,5.55,3.335,2],[-122,-74,-6.2,5.55,3.335,2],[-122,-94,-6.2,5.55,3.335,2],[-122,-105,-6.2,5.55,3.335,2],[-143,-74,-6.2,5.55,3.335,2],[-143,-94,-6.2,5.55,3.335,2],[-143,-105,-6.2,5.55,3.335,2],[-164,-74,-6.2,5.55,3.335,2],[-164,-94,-6.2,5.55,3.335,2],[-164,-105,-6.2,5.55,3.335,2],[-15,-60,-6.2,.1,.1,2],[-31,-60,-6.2,.1,.1,2],[-47,-60,-6.2,.1,.1,2],[-47,-89,-6.2,.1,.1,2],[-63,-60,-6.2,.1,.1,2],[-63,-89,-6.2,.1,.1,2],[-79,-60,-6.2,.1,.1,2],[-79,-89,-6.2,.1,.1,2],[-95,-60,-6.2,.1,.1,2],[-95,-89,-6.2,.1,.1,2],[-111,-60,-6.2,.1,.1,2],[-111,-89,-6.2,.1,.1,2],[-127,-60,-6.2,.1,.1,2],[-127,-89,-6.2,.1,.1,2],[-143,-60,-6.2,.1,.1,2],[-143,-89,-6.2,.1,.1,2],[-159,-60,-6.2,.1,.1,2],[-159,-89,-6.2,.1,.1,2],[-175,-60,-6.2,.1,.1,2],[-175,-89,-6.2,.1,.1,2],[35,-74,-6.2,5.55,3.335,2],[35,-94,-6.2,5.55,3.335,2],[42,-105,-6.2,5.55,3.335,2],[63,-74,-6.2,5.55,3.335,2],[63,-94,-6.2,5.55,3.335,2],[63,-105,-6.2,5.55,3.335,2],[79,-74,-6.2,5.55,3.335,2],[79,-94,-6.2,5.55,3.335,2],[79,-105,-6.2,5.55,3.335,2],[122,-74,-6.2,5.55,3.335,2],[122,-94,-6.2,5.55,3.335,2],[122,-105,-6.2,5.55,3.335,2],[143,-74,-6.2,5.55,3.335,2],[143,-94,-6.2,5.55,3.335,2],[143,-105,-6.2,5.55,3.335,2],[164,-74,-6.2,5.55,3.335,2],[164,-94,-6.2,5.55,3.335,2],[164,-105,-6.2,5.55,3.335,2],[15,-60,-6.2,.1,.1,2],[31,-60,-6.2,.1,.1,2],[47,-60,-6.2,.1,.1,2],[47,-89,-6.2,.1,.1,2],[63,-60,-6.2,.1,.1,2],[63,-89,-6.2,.1,.1,2],[79,-60,-6.2,.1,.1,2],[79,-89,-6.2,.1,.1,2],[95,-60,-6.2,.1,.1,2],[95,-89,-6.2,.1,.1,2],[111,-60,-6.2,.1,.1,2],[111,-89,-6.2,.1,.1,2],[127,-60,-6.2,.1,.1,2],[127,-89,-6.2,.1,.1,2],[143,-60,-6.2,.1,.1,2],[143,-89,-6.2,.1,.1,2],[159,-60,-6.2,.1,.1,2],[159,-89,-6.2,.1,.1,2],[175,-60,-6.2,.1,.1,2],[175,-89,-6.2,.1,.1,2],[23,-64,-6.2,2.4,1.7,6],[-23,-64,-6.2,4.3,1.955,2],[23,-64,-6.2,4.3,1.955,2],[130,-64,-6.2,4.3,1.955,2],[-74,-127,-6.2,6.695,6.695,2],[-84,-131,-6.2,1,1,2],[-84,-123,-6.2,1,1,2],[-64,-131,-6.2,1,1,2],[-64,-123,-6.2,1,1,2],[74,-127,-6.2,6.695,6.695,2],[64,-131,-6.2,1,1,2],[64,-123,-6.2,1,1,2],[84,-131,-6.2,1,1,2],[84,-123,-6.2,1,1,2],[-18,-115,-.2,1.9,.5,2],[-23,-115,-.2,1.9,.5,2],[-28,-115,-.2,1.9,.5,2],[-33,-115,-.2,1.9,.5,2],[18,-115,-.2,1.9,.5,2],[23,-115,-.2,1.9,.5,2],[28,-115,-.2,1.9,.5,2],[33,-115,-.2,1.9,.5,2],[0,-114.9,-.2,13.5,.9,2],[6.754998149518622,-119.14500000000001,-.2,.5503392041388941,.4450381676153508,2],[5.975146656328028,-118.70093053387487,-.2,.647531647022118,.4179034649974567,2],[5.013743355555007,-118.31760178189998,-.2,.7314299122122707,.38445172079984435,2],[3.900000000000001,-118.0066609942304,-.2,.7994847933761208,.3456993493425592,2],[2.6677571179402166,-117.77755594935583,-.2,.8496284773869355,.30282382182268397,2],[-2.667757117940214,-117.77755594935583,-.2,.8496284773869356,.30282382182268397,2],[-3.8999999999999986,-118.0066609942304,-.2,.7994847933761208,.3456993493425592,2],[-5.013743355555007,-118.31760178189998,-.2,.7314299122122707,.38445172079984435,2],[-5.975146656328027,-118.70093053387487,-.2,.6475316470221181,.4179034649974567,2],[-6.75499814951862,-119.145,-.2,.5503392041388945,.4450381676153506,2],[-6.754998149518621,-122.25500000000001,-.2,.5503392041388944,.4450381676153507,2],[-5.975146656328031,-122.69906946612514,-.2,.6475316470221176,.4179034649974568,2],[-5.0137433555550075,-123.08239821810002,-.2,.7314299122122707,.38445172079984447,2],[-3.9000000000000035,-123.3933390057696,-.2,.7994847933761207,.3456993493425592,2],[-2.6677571179402144,-123.62244405064418,-.2,.8496284773869356,.3028238218226841,2],[2.667757117940218,-123.62244405064418,-.2,.8496284773869355,.30282382182268414,2],[3.8999999999999946,-123.3933390057696,-.2,.799484793376121,.3456993493425589,2],[5.013743355555006,-123.08239821810002,-.2,.7314299122122707,.38445172079984435,2],[5.975146656328026,-122.69906946612514,-.2,.6475316470221181,.4179034649974567,2],[6.754998149518623,-122.255,-.2,.550339204138894,.44503816761535075,2],[-3.6,-119.89,-.2,1.5,1.02,2],[-11,-119.89,-.2,1.5,1.02,2],[-13.84,-117.57,-.2,.575,.575,2],[3.6,-119.89,-.2,1.5,1.02,2],[11,-119.89,-.2,1.5,1.02,2],[13.84,-117.57,-.2,.575,.575,2],[10.45,-124.51,-.2,2.8,.44,2],[-10.48,-125.15,-.2,3,.28,2]];var{abs:jn,min:_l,max:Sh,hypot:vl,sin:Ts,cos:Da,floor:rr}=Math,Ie=(i,e,t)=>jn(i-e)<t;var Si=.31,La=new Map;function wh(i,e){return rr(i/6)*1e3+rr(e/6)}for(let[i,e,t,n,s,r]of bh)for(let a=i-n-Si;a<i+n+Si+6;a+=6)for(let o=e-s-Si;o<e+s+Si+6;o+=6){let u=wh(a,o);La.has(u)||La.set(u,[]),La.get(u).push([i,e,t,n+Si,s+Si,r])}function Mi(i,e,t,n=32){let s=e/2-.8;return t/2*_l(1,i/s)+t/2*Sh(0,(i-s-1.6)/s)}var Mh=(i,e)=>-33.96+(1-(e+6.15)/34.5)*(5.35*Ts(Math.PI*2*(i-41)/102-.13)+1.15*Ts(Math.PI*4*(i-41)/102));function ar(i,e){return[90+i*Da(.245)-e*Ts(.245),2+e*Da(.245)+i*Ts(.245)]}function Ua(i,e,t){let n=jn(i),s=(i-90)*Da(.245)+(e-2)*Ts(.245),r=-(i-90)*Ts(.245)+(e-2)*Da(.245),a=(o,u,l,c)=>Ie(n,o,l+Si)&&Ie(e,u,c+Si);for(let[o,u,l,c,h,d]of La.get(wh(i,e))||[])if(t>l-1.6&&t<l+d&&Ie(i,o,c)&&Ie(e,u,h))return null;if(e<=-54.7||t<-5.99&&n>105.4){if(n>252||t>5&&[33,171].some(o=>a(o,-163,.13,.13)||a(o,-175,.13,.13)))return null;if(n>=11.9&&n<=34.4&&e<-98.2&&e>=-114){if(n>=16&&n<=30&&Ie(e,-101,2.76))return Ie(e,-101,2.02)?-6.2+Mi(n-16,14,6):null;if(n>=16&&n<=30&&Ie(e,-110,2.76))return Ie(e,-110,2.02)?-.2+Mi(30-n,14,6):null;if(n>30&&n<=33.6&&e<-98.99&&e>-112.02&&t>-1.2)return-.2;if(n>=12.4&&n<16&&e<-108&&t>5||n<20.61&&n>=16&&e<-112.78&&t>5)return 5.8;if(t>-2||n>=16&&n<=30&&Ie(e,-105.5,2.3))return null}if(e<-113.99&&t>5)return Ie(n,22.5,6.61)&&e>=-158.2||Ie(e,-169,n>184?8.47:11.64)||n>=12.4&&n<=16&&e>=-119.55?5.8:null;if(e<-114){if(i>=96.6&&i<=110.6&&Ie(e,-169,3.52))return Ie(jn(e+169),1.68,1.34)?-11.6+Mi(i-96.6,14,5.4):null;if(t<-6.45)return i>61.6&&i<144.4&&e<-138.6&&e>-201.4?-11.6:null;if(n>=18&&n<=34&&Ie(jn(e+169),11,2.18))return Ie(jn(e+169),11,1.64)?-6.2+Mi(34-n,16,6):null;if(n>=18&&n<=34&&Ie(e,-169,9)||t<-1.2&&vl(i-100,e+169)<13.46&&!(i>=110.6&&Ie(e+169,0,3.1)))return null}return Ie(e,-124,2.35)&&n>=35&&n<=51&&t<1?Ie(e,-124,1.99)?-6.2+Mi(51-n,16,6):null:t>-1.2&&e<=-114?n<=18&&e<-134&&e>-197.55||n<182&&n>=18&&Ie(jn(e+169),21.5,7.06)?-.2:n>35||e<-134.47||e>-114.46||Ie(n,15,.49)&&!Ie(e,-121.24,1.29)||Ie(e,-127,.5)&&n>=2.6&&n<=15?null:-.2:e<-114&&Ie(n,10,.61)||e<-113.52&&Ie(n,50,.54)&&e>-114.48||n>182||e<-222||e>-34.6||e<-113.52&&e>-114.48&&(!Ie(n,50,4.4)||Ie(n,50,.54))||e>-54.7&&(n<105.38||e>-35&&n>=105.38)||(Ie(e,-56,.43)||Ie(e,-62,.43))&&n>11&&n<83&&Ie((n+3)%10,5,.42)?null:-6.2}if(e<=-50.67||n>141.44||e>37)return null;if(e<-34.33&&n>=82){if(n>105.4||e>-40.5||Ie(e,-43,.36)||e<-50.32)return null;let o=n-82;return-_l(6.2,(rr(o/5.85)+_l(1,o%5.85/4.3))*1.55)}if(Ie(n,9,1.1)&&(Ie(e,3.6,1.1)||Ie(e,12.4,1.1))||vl((n-22)/5.47,(e+20)/9.16)<1)return null;if(n<41){if([19,44,65].some(u=>a(u,-49,3.1,.57)))return null;let o=e<-21?29+(-21-e)*11/13:e<-7?21+(-7-e)*8/14:e<6?18+(6-e)*3/13:e<21?18+(e-6)*2/15:20+(e-21)*3/17;if(jn(n-o)<.73&&e>=-34.4&&!Ie(e,.4,2.48)||a(19.6,-6,.6,.32)||a(19.6,5.5,.6,.32))return null}if(a(40.9,-33.67,1.8,1.75))return null;if(n>=41&&e<Mh(n,t)+1.19)return e>Mh(n,t)-.87||n>=82||[19,44,65].some(o=>a(o,-49,3.1,.57))?null:0;if(e<-34.32&&n>82||[[34,-18],[27,-3],[28,12],[32.7,28]].some(([o,u])=>a(o,u,1.28,1.28)))return null;if(i<0){if(n<45&&n>=31&&Ie(e,7,2.34))return Ie(e,7,1.62)?Mi(n-31,14,5.2):null;if(a(34,-3,1.5,5)||[24,26.35,28.7].some(o=>a(o,-5.3,.12,1)))return null;if(n>=42.6&&n<=137.36&&e<-19.99){if(Ie((n-43)%18,3,.42)&&e<-25.34||e<-25.59||n<43.39||n>136.61)return null;let o=rr((n-43)/18),u=n-43-o*18;return u<4?5.2*o:e>-20.38?null:o<5?5.2*o+Mi(u-4,14,5.2):null}if(n>=45&&e>=-20){if(e>11.15)return null;let o=Sh(0,Math.round(t/5.2));return o&&n<45.36&&!(o==1&&Ie(e,7,1.62))||e<-19.62&&!Ie(n,45+18*o,1.58)?null:o*5.2}if(n>137.36&&e<-20||n<45&&e<-19.99&&n>=42.6||t>1)return null}else{if([-12,12,34].some(o=>a(40,o,2.89,2.2))||i>=42.34&&i<=44.35&&t<1&&!Ie(e,-19,1.95))return null;if(i>=44){if(t>13&&s>=-33.8&&s<=-21.7&&jn(r)<(s<-25.86?1.32:.89))return s<=-25.86?15.75:15.86-(s+25.86)*.48/.924;if(i>57.6&&t>14&&i<60&&Ie(e,-5.6,1.54))return 15.75;if(i>57.62||e<-23.58||e>25.57)return null;if(e>=-20&&e<-7){if(i<45&&t<1)return 0;if(i<44.96&&i>=44.31&&t>10&&t<11)return 10.5;if(i>=57||i<45)return null;let o=rr((i-45)/4);return Ie(i,47+4*o,1.63)?o*5.25+Mi(o==1?-7-e:e+20,13,5.25):null}return i<44.31&&t>1?null:e>=-2?t<3||e<-1.65&&t>13&&i>57||[46,56].some(o=>[3,13,23].some(u=>a(o,u,.25,.25)))?null:5.25*Math.round(t/5.25):e>=-7?t<10?5.25:15.75:t<5?0:10.5}}return 0}function As(i,e,t,n=!0){let s=Math.ceil(vl(e,t)/.095);function r(a,o){let u=i[0]+a,l=i[1]+o,c=Ua(u,l,i[2]);return c==null||jn(c-i[2])>.18?!1:(i[0]=u,i[1]=l,i[2]=c,!0)}for(let a=0;a<s;a++)if(!r(e/s,t/s)&&!(n&&(r(e/s,0)||r(0,t/s))))return!1;return!0}var Na=[["\u5E55\u5899\u8FB9\u4E0A\u697C",[[-45,-23,0],[-63,-23],[-81,-23],[-99,-23],[-117,-23],[-135,-23],[-135,-18.9]]],["\u81EA\u4E60\u540E\u4E0B\u697C",[[-135,-18.9,26],[-135,-23],[-45,-23],[-45,-18.8],[-38,-9],[-37,3.3],[-30,2.48],[-21,1],[-5,1]]],["\u7A7F\u8FC7\u5E7F\u573A\u53BB\u4E66\u57CE",[[-4,-32,0],[-4,-46],[-82,-46],[-105.4,-46],[-108,-46],[-108,-67],[-14,-67],[-14,-101],[-32,-101],[-32,-110],[-14,-110],[-14,-117],[-22.5,-117],[-22.5,-169],[32,-169]]],["\u5C4B\u9876\u5F80\u83B2\u82B1\u5C71",[[-166,-169,5.8],[248,-169]]],["\u5C4B\u9876\u5F80\u5E02\u6C11\u4E2D\u5FC3",[[167,-169,5.8],[-248,-169]]],["\u91D1\u6811\u5927\u5385\u5230\u89C2\u4F17\u5E2D",[[16,1,0],[23,1],[31,1],[36,-8],[36.5,-20.72],[44.55,-20.72],[44.55,-22],[47,-22],[47,-5],[51,-5],[51,-22],[55,-22],[55,-5.75],[58,-5.75],ar(-31,0),ar(-25.86,0),ar(-22.1,0)]],["\u97F3\u4E50\u5385\u53BB\u770B\u6F14\u51FA",[[12,-34,0],[12,-46],[49,-46],[52,-42],[59,-42],[62,-46],[82,-46],[105.4,-46],[108,-46],[108,-67],[73,-67],[73,-77]]],["\u5230\u4E66\u57CE\u770B\u4E66",[[50,-84,-6.2],[52.5,-100],[52.5,-159],[52.5,-169],[77,-169]]],["\u4ECE\u5E7F\u573A\u5230\u4E66\u5427",[[52.5,-70,-6.2],[52.5,-124],[51,-124],[35,-124],[31,-124],[31,-121.45],[0,-121.45],[0,-116.8],[-7,-116.8]]],["\u5E7F\u573A\u5230\u83B2\u82B1\u5C71\u65B9\u5411",[[-14,-70,-6.2],[-14,-101],[-32,-101],[-32,-110],[-14,-110],[-14,-117],[-22.5,-117],[-22.5,-169],[248,-169]]],["\u56FE\u4E66\u9986\u5165\u95E8",[[-7,1,0],[-21,1],[-30,2.48],[-37,3.3],[-38,-9],[-45,-18.8],[-45,-23],[-63,-23],[-63,-18.8]]],["\u5357\u533A \xB7 \u4E00\u573A\u8BB2\u5EA7",[[-52.5,-91,-6.2],[-52.5,-143],[-52.5,-158],[-36,-158],[-16,-158],[-14,-158],[-14,-169],[-17,-169]]],["\u5317\u533A \xB7 \u5230\u7AE5\u4E66\u533A",[[52.5,-134,-6.2],[52.5,-154.5],[116,-154.5],[116,-167.32],[110.6,-167.32],[96.6,-167.32],[92,-167.32],[92,-169],[75,-169]]],["\u5939\u5C42 \xB7 \u901B\u5230\u4E66\u5427",[[76,-151.2,-.2],[15,-151.2],[0,-151.2],[0,-121.45],[0,-116.8],[-7,-116.8]]],["\u5317\u533A \xB7 \u767B\u4E0A\u770B\u53F0",[[52.5,-134,-6.2],[52.5,-158],[36,-158],[16,-158],[14,-158],[14,-169],[17,-169]]]];var Fa=[["\u798F\u7530\u4E2D\u8F74",[194,-364,176],[0,-83,0],"\u62D6\u52A8\u8F6C\u5934\uFF0C\u53CC\u6307\u6ED1\u52A8\u8FDB\u9000\uFF0C\u53CC\u51FB\u98DE\u8FD1\u3002\u6309 E \u5347\u9AD8\u3001Q \u964D\u4F4E\uFF0C\u6309\u4F4F Shift \u52A0\u901F\u3002"],["\u4E24\u9986\u4E4B\u95F4",[-5,-32,0],[-22,0,6],"\u5F80\u524D\u662F\u94F6\u6811\u4E0E\u91D1\u6811\uFF0C\u8F6C\u8EAB\u4FBF\u662F\u4E66\u57CE\u3002"],["\u56FE\u4E66\u9986\u5165\u53E3",[-13,1,0],[-31,1,5],"\u8FDB\u95E8\u7ED5\u5230\u670D\u52A1\u53F0\u53F3\u4FA7\uFF0C\u8F6C\u5411\u5E55\u5899\uFF0C\u8DDF\u7740\u53F0\u9636\u5411\u4E0A\u3002"],["\u9760\u7A97\u7684\u697C\u68AF",[-45,-23,0],[-63,-23,6.3],"\u6CBF\u7740\u73BB\u7483\u5411\u5357\u8D70\u3002\u6BCF\u5230\u4E00\u5C42\uFF0C\u53F3\u624B\u8FB9\u90FD\u6709\u901A\u5F80\u4E66\u684C\u7684\u5F00\u53E3\u3002"],["\u4E8C\u5C42\u9605\u89C8\u533A",[-63,-18.88,5.2],[-53,-13,6.6],"\u6CBF\u7A97\u5750\u4E0B\uFF0C\u8EAB\u540E\u662F\u4E66\u67B6\u3002\u8F6C\u8EAB\u5C31\u80FD\u770B\u89C1\u4E0B\u4E00\u6BB5\u697C\u68AF\u3002"],["\u516D\u5C42\u7A97\u8FB9",[-135,-23,26],[-111,-23,20],"\u9694\u7740\u73BB\u7483\u5F80\u4E0B\u770B\uFF0C\u53F0\u9636\u4E00\u76F4\u5EF6\u4F38\u5230\u95E8\u5385\u3002"],["\u97F3\u4E50\u5385\u91D1\u6811",[23,1,0],[36,-13,9],"\u5411\u5DE6\u7ED5\u8FC7\u91D1\u6811\uFF0C\u4ECE\u6728\u5899\u8FB9\u7684\u95E8\u8FDB\u5165\u697C\u68AF\u95F4\u3002"],["\u97F3\u4E50\u5385\u697C\u68AF",[47,-22,0],[47,-6,6.6],"\u6CBF\u5BBD\u68AF\u8F6C\u4E24\u6B21\u5F2F\uFF0C\u4ECE\u6700\u9AD8\u4E00\u5C42\u8FDB\u5165\u6F14\u594F\u5385\u3002"],["\u6F14\u594F\u5927\u5385",[...ar(-25.98,0),15.75],[103,5,9],"\u987A\u7740\u5EA7\u5E2D\u4E2D\u95F4\u7684\u53F0\u9636\u8D70\uFF0C\u821E\u53F0\u3001\u53CD\u5C04\u677F\u548C\u7BA1\u98CE\u7434\u4F9D\u6B21\u8FDB\u5165\u89C6\u91CE\u3002"],["\u6307\u6325\u53F0",[100.43,4.56,4.42],[78,-1,12.74],"\u4ECE\u6307\u6325\u53F0\u51FA\u53D1\uFF0C\u53EF\u76F4\u63A5\u98DE\u5411\u89C2\u4F17\u5E2D\u6216\u7BA1\u98CE\u7434\u3002"],["\u300A\u5929\u7C41\u4E4B\u97F3\u300B",[18,-70,-6.2],[23,-64,-3.6],"\u6839\u636E\u6B4C\u5531\u8005\u7ACB\u4E8E\u5C71\u5DC5\u7684\u610F\u8C61\u91CD\u5851\u3002\u5728\u97F3\u4E50\u5385\u4E1C\u5357\u89D2\u3001\u9E4F\u7A0B\u4E09\u8DEF\u897F\u4FA7\u7684\u7EFF\u5E26\u4E2D\u3002"],["\u5E7F\u573A\u6C34\u5899",[-42,-67,-6.2],[-35,-42,1.8],"\u62AC\u5934\u770B\u91D1\u8272\u7684\u9986\u540D\u548C\u7AD6\u7434\u822C\u7684\u5E55\u5899\u3002"],["\u5468\u672B\u7684\u8857\u89D2",[70,-84.5,-6.2],[70,-88,-4.85],"\u5468\u672B\u7684\u5409\u4ED6\u548C\u5C0F\u63D0\u7434\uFF0C\u5728\u4EBA\u7FA4\u4E4B\u95F4\u54CD\u8D77\u3002"],["\u6DF1\u5733\u4E66\u57CE",[48,-91,-6.2],[49,-114,-2],"\u524D\u65B9\u662F\u4E2D\u5FC3\u4E66\u57CE\u3002\u7A7F\u8FC7\u897F\u95E8\uFF0C\u6CBF\u5185\u8857\u76F4\u8D70\u5230\u5317\u533A\u5927\u53F0\u9636\u3002"],["\u4E66\u57CE\u5185\u8857",[52.5,-145,-6.2],[49,-166,-3.9],"\u4ECE\u4E24\u6392\u5E97\u94FA\u4E4B\u95F4\u7A7F\u8FC7\uFF0C\u5411\u53F3\u662F\u8BB2\u53F0\uFF0C\u5411\u5DE6\u53EF\u53BB\u5706\u5F62\u4E2D\u5EAD\u3002"],["\u5C4B\u9876\u82B1\u56ED",[-22.5,-163,5.8],[42,-169,7],"\u5317\u5411\u83B2\u82B1\u5C71\uFF0C\u5357\u5411\u5E02\u6C11\u4E2D\u5FC3\u3002\u8FD9\u91CC\u4FDD\u7559\u4E86\u4E24\u7AEF\u7684\u8FDE\u6865\u3002"],["\u5317\u7AEF\u8FDE\u6865",[186,-169,5.8],[270,-169,13],"\u6CBF\u6865\u5411\u5317\u770B\u83B2\u82B1\u5C71\uFF0C\u6A21\u578B\u5230\u6865\u7684\u5C3D\u5934\u4E3A\u6B62\u3002"],["\u5357\u7AEF\u8FDE\u6865",[-185,-169,5.8],[-270,-169,9],"\u5411\u5357\u662F\u5E02\u6C11\u4E2D\u5FC3\u65B9\u5411\uFF0C\u8F6C\u8EAB\u4FBF\u80FD\u8D70\u56DE\u4E66\u57CE\u3002"],["\u4E24\u9986\u4E1C\u7ACB\u9762",[12,-260,87],[0,-8,9],"\u9009\u62E9\u73AF\u7ED5\u89C2\u5BDF\u4E24\u9986\uFF0C\u5728\u56FE\u5C42\u91CC\u6253\u5F00\u5C4B\u9876\u6216\u9690\u85CF\u73BB\u7483\u3002"],["\u300A\u97EC\u300B",[-27,-70,-6.2],[-23,-64,-4.4],"\u56FE\u4E66\u9986\u4E1C\u5317\u89D2\u3002\u96D5\u5851\u5F62\u6001\u4E3A\u610F\u8C61\u590D\u539F\u3002"],["\u300A\u56DB\u624B\u8054\u5F39\u300B",[125,-70,-6.2],[130,-64,-4.5],"\u97F3\u4E50\u5385\u4E1C\u5317\u89D2\uFF0C\u6CBF\u9E4F\u7A0B\u4E09\u8DEF\u6563\u6B65\u53EF\u4EE5\u770B\u89C1\u3002"],["24 \u5C0F\u65F6\u4E66\u5427",[0,-122,-.2],[-9,-117,1.1],"\u6CBF\u73AF\u5F62\u4E66\u5ECA\u5F80\u7A97\u8FB9\u8D70\uFF0C\u9694\u8857\u5C31\u662F\u4F60\u767D\u5929\u81EA\u4E60\u7684\u5730\u65B9\u3002"],["\u4E66\u5427 \xB7 \u4E34\u7A97\u5EA7\u4F4D",[-7,-115.36,-.57],[-54,-37,6.5],"\u4ECE\u8FD9\u91CC\u62AC\u5934\uFF0C\u53EF\u4EE5\u671B\u89C1\u4E24\u9986\u3002\u9009\u53F3\u4E0A\u89D2\u7684\u300C\u591C\u8BFB\u300D\uFF0C\u542C\u7A97\u5916\u7684\u96E8\u3002"],["\u5317\u533A \xB7 \u5706\u5EAD",[64,-127.2,-6.2],[74,-127,1.5],"\u5929\u5149\u4ECE\u5706\u5F62\u5EAD\u9662\u843D\u5230\u6811\u51A0\u4E0A\uFF0C\u697C\u4E0A\u662F\u5C4B\u9876\u82B1\u56ED\u3002"],["\u5357\u533A \xB7 \u65B9\u5EAD",[-64,-127.2,-6.2],[-74,-127,1.5],"\u5357\u533A\u7684\u65B9\u5EAD\u4E0E\u5317\u533A\u7684\u5706\u5EAD\u9694\u7740\u4E2D\u5385\u76F8\u671B\u3002"],["\u5357\u533A \xB7 \u5927\u53F0\u9636",[-18.7,-169,-.2],[-41,-169,-3.95],"\u5750\u4E0A\u6728\u53F0\u9636\uFF0C\u671B\u5411\u8BB2\u53F0\u3002\u4E24\u4FA7\u7A84\u68AF\u8FDE\u7740\u9996\u5C42\u548C\u8DE8\u8857\u5939\u5C42\u3002"],["\u5357\u533A \xB7 \u4ECE\u53F0\u4E0A\u770B",[-39,-169,-5.69],[-21,-169,-1.86],"\u8F6C\u8EAB\u770B\u89C2\u4F17\u5E2D\u3002\u6CBF\u4E24\u8FB9\u7684\u697C\u68AF\u4E0A\u53BB\uFF0C\u7A7F\u8FC7\u8FDE\u5ECA\u5C31\u662F\u5317\u533A\u3002"],["\u5317\u533A \xB7 \u5927\u53F0\u9636",[36.45,-164,-6.2],[23,-170,-1.1],"\u6CBF\u5927\u53F0\u9636\u4E24\u8FB9\u4E0A\u697C\uFF0C\u5728\u5939\u5C42\u770B\u4E00\u573A\u5206\u4EAB\u4F1A\u3002"],["\u5317\u533A \xB7 \u73AF\u5F62\u4E2D\u5EAD",[83,-169,-4.7],[100,-169,-6.2],"\u73BB\u7483\u62A4\u680F\u73AF\u7ED5\u4E0B\u6C89\u4E2D\u5EAD\u3002\u7ED5\u5230\u53E6\u4E00\u7AEF\uFF0C\u6CBF\u53CC\u68AF\u4E0B\u5230\u7AE5\u4E66\u533A\u3002"],["\u5317\u533A \xB7 \u7AE5\u4E66\u533A",[92,-169,-11.6],[76,-165,-10.2],"\u8F6C\u8EAB\u770B\u6311\u7A7A\u7684\u4E2D\u5EAD\u4E0E\u901A\u5F80\u9996\u5C42\u7684\u53CC\u68AF\u3002"],["\u5939\u5C42 \xB7 \u89C2\u666F\u5ECA",[87,-153.86,-.2],[101,-169,-5.4],"\u4E00\u4FA7\u662F\u5C0F\u5E97\uFF0C\u53E6\u4E00\u4FA7\u53EF\u4EE5\u4FEF\u770B\u4E2D\u5EAD\u3002\u987A\u7740\u5ECA\u9053\u5411\u5357\u8D70\u5230\u4E66\u5427\u3002"],["\u897F\u5E7F\u573A \xB7 \u5C4B\u9876\u5165\u53E3",[-14,-101,-6.2],[-30,-101,1.1],"\u6CBF\u7ACB\u9762\u4E0A\u697C\uFF0C\u7ECF\u8FC7\u5E73\u53F0\u6298\u8FD4\u56DE\u6765\uFF0C\u518D\u62D0\u8FDB\u5C4B\u9876\u82B1\u56ED\u3002"],["\u897F\u5E7F\u573A \xB7 \u8F6C\u89D2\u5E73\u53F0",[-32,-110,-.2],[-15,-110,6.4],"\u518D\u4E0A\u4E00\u6BB5\uFF0C\u8F6C\u5411\u82B1\u56ED\uFF0C\u4ECE\u7EFF\u836B\u91CC\u8D70\u4E0A\u5357\u5317\u6B65\u9053\u3002"],["\u9996\u5C42 \xB7 \u5496\u5561\u4E0E\u6587\u521B",[72,-157,-6.2],[64,-148,-4.3],"\u770B\u770B\u6A71\u7A97\u4E0E\u706F\u4E0B\u7684\u5C55\u684C\uFF0C\u518D\u4ECE\u8857\u89D2\u8F6C\u8FDB\u901A\u9AD8\u7684\u4E66\u5385\u3002"]];var Eh=[{slate:["273036"],ink:["17212a"],edge:["47515c"],shale:["373d40"],bronze:["66584f"],granite:["988878"],grey:["8b979d"],fog:["bdc6cb"],marble:["e8e5de"],shell:["fef9ee"],joint:["a6a7a3"],plaza:["d5d2ca"],white:["f9f7eb"],blue:["375970"],water:["557f88"],tile:["656364"],asph:["606468"],glass:["70acc4",.34],g1:["467d9b",.54],g2:["8dbbce",.43],g3:["568399",.43],clear:["a4e5f3",.24],steel:["a6afb0",1,.57],silver:["d2d8d7",1,.4],mercury:["818a90",1,.55],gold:["e8a241",1,.36],glint:["ffd281",1,.27],oak:["c69461"],ash:["edc992"],stage:["e6ae64"],wood:["723323"],umber:["703426"],mahogany:["46171c"],wine:["7b1d2b"],scarlet:["9e001d"],red:["a60926"],velvet:["941627"],amber:["ffd497",1,0,2.5],bulb:["fff1cc",1,0,4],milk:["fffcf0",1,0,.7],moss:["61855b"],leaf:["507858"],pine:["355e53"],lime:["7d9859"],jade:["608765"],bark:["57493f"],grass:["7d965f"],cloud:["b8c9cd"],haze:["a0b4bf"],skyline:["93a8b6"],ochre:["d39751"],teal:["346976"],papaya:["e3b667"],dust:["a36659"],linen:["eee4d5"],spine:["517181"],navy:["324154"],oat:["e1b789"],paper:["faf2df"],sienna:["b65333"],peacock:["18545a"],dusk:["243e53"],apricot:["f9b85c"],clay:["c5816a"],strip:["ffe7bb",1,0,1.5]},[["01 \u57CE\u5E02 \xB7 \u798F\u4E2D\u4E00\u8DEF","plaza",32,48],["01 \u57CE\u5E02 \xB7 \u798F\u4E2D\u4E00\u8DEF","asph",8,12],["01 \u57CE\u5E02 \xB7 \u798F\u4E2D\u4E00\u8DEF","linen",32,48],["01 \u57CE\u5E02 \xB7 \u798F\u4E2D\u4E00\u8DEF","marble",1440,2160],["01 \u57CE\u5E02 \xB7 \u798F\u4E2D\u4E00\u8DEF","white",456,684],["02 \u73AF\u5883 \xB7 \u6811\u9635\u4E0E\u8349\u5761","bark",8584,13920],["02 \u73AF\u5883 \xB7 \u6811\u9635\u4E0E\u8349\u5761","pine",2224,3892],["02 \u73AF\u5883 \xB7 \u6811\u9635\u4E0E\u8349\u5761","moss",2960,5180],["02 \u73AF\u5883 \xB7 \u6811\u9635\u4E0E\u8349\u5761","leaf",2448,4284],["02 \u73AF\u5883 \xB7 \u6811\u9635\u4E0E\u8349\u5761","jade",2880,5040],["02 \u73AF\u5883 \xB7 \u6811\u9635\u4E0E\u8349\u5761","lime",624,1092],["03 \u8FDC\u666F \xB7 \u798F\u7530\u8F6E\u5ED3\u793A\u610F","skyline",64,96],["03 \u8FDC\u666F \xB7 \u798F\u7530\u8F6E\u5ED3\u793A\u610F","cloud",648,972],["03 \u8FDC\u666F \xB7 \u798F\u7530\u8F6E\u5ED3\u793A\u610F","haze",2752,4128],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","slate",368,592],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","plaza",720,1080],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","shale",16,24],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","edge",496,744],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","water",16,24],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","steel",2464,4320],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","joint",1872,2808],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","teal",190,320],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","granite",160,280],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","bronze",160,280],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","dust",38,64],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","white",76,128],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","grey",48,72],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","oak",48,72],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","fog",16,24],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","slate",32,48],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","milk",192,288],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","clear",8,4],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","steel",1248,1976],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","joint",448,672],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","plaza",584,496],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","blue",832,1248],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","silver",1664,2496],["05 \u8FDE\u5ECA \xB7 \u96E8\u68DA","marble",832,1248],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","ink",38,64],["04 \u5E73\u53F0 \xB7 \u53F0\u9636\u4E0E\u6C34\u5899","linen",38,64],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","ink",56,84],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","slate",280,420],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","shale",400,600],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","blue",1064,1596],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","edge",24,36],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","wood",72,108],["10 \u56FE \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","umber",136,204],["11 \u56FE \xB7 \u5C4B\u9762","bronze",72,36],["11 \u56FE \xB7 \u5C4B\u9762","edge",200,300],["11 \u56FE \xB7 \u5C4B\u9762","tile",24,12],["11 \u56FE \xB7 \u5C4B\u9762","granite",416,624],["11 \u56FE \xB7 \u5C4B\u9762","grey",424,636],["11 \u56FE \xB7 \u5C4B\u9762","silver",8,12],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","g1",292,146],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","mercury",2880,4320],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","silver",6248,9372],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","glass",648,324],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","g2",272,136],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","steel",5856,8784],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","g3",228,114],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","granite",8,12],["12 \u56FE \xB7 \u7AD6\u7434\u5E55\u5899","joint",160,240],["13 \u56FE \xB7 \u6C34\u6676\u6298\u9876","g1",30,10],["13 \u56FE \xB7 \u6C34\u6676\u6298\u9876","mercury",384,576],["13 \u56FE \xB7 \u6C34\u6676\u6298\u9876","silver",4224,6336],["13 \u56FE \xB7 \u6C34\u6676\u6298\u9876","g3",12,4],["13 \u56FE \xB7 \u6C34\u6676\u6298\u9876","g2",6,2],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","steel",344,516],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","glass",116,58],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","silver",456,684],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","clear",36,34],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","slate",24,36],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","amber",16,24],["14 \u56FE \xB7 \u5165\u53E3\u73BB\u7483","milk",48,72],["15 \u56FE \xB7 \u94F6\u6811","grey",96,176],["15 \u56FE \xB7 \u94F6\u6811","silver",512,768],["15 \u56FE \xB7 \u94F6\u6811","white",1312,1968],["15 \u56FE \xB7 \u94F6\u6811","bulb",64,96],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","marble",344,540],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","joint",368,552],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","pine",352,528],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","leaf",72,108],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","jade",152,228],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","moss",128,192],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","slate",72,120],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","teal",76,128],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","granite",48,84],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","bronze",48,84],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","dust",62,100],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","grey",256,384],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","amber",64,96],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","clear",24,12],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","steel",264,396],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","silver",48,72],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","oak",8,12],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","white",8,12],["16 \u56FE \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","ink",32,48],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","ink",56,84],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","slate",264,396],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","shale",400,600],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","blue",1064,1596],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","edge",8,12],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","wood",72,108],["10 \u4E50 \xB7 \u897F\u5899\u4E0E\u7AEF\u5899","umber",136,204],["11 \u4E50 \xB7 \u5C4B\u9762","bronze",72,36],["11 \u4E50 \xB7 \u5C4B\u9762","edge",200,300],["11 \u4E50 \xB7 \u5C4B\u9762","tile",24,12],["11 \u4E50 \xB7 \u5C4B\u9762","granite",416,624],["11 \u4E50 \xB7 \u5C4B\u9762","grey",424,636],["11 \u4E50 \xB7 \u5C4B\u9762","silver",8,12],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","g2",288,144],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","mercury",2880,4320],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","silver",6248,9372],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","glass",572,286],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","g3",308,154],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","steel",5856,8784],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","g1",272,136],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","granite",8,12],["12 \u4E50 \xB7 \u7AD6\u7434\u5E55\u5899","joint",160,240],["13 \u4E50 \xB7 \u6C34\u6676\u6298\u9876","g1",30,10],["13 \u4E50 \xB7 \u6C34\u6676\u6298\u9876","mercury",384,576],["13 \u4E50 \xB7 \u6C34\u6676\u6298\u9876","silver",4224,6336],["13 \u4E50 \xB7 \u6C34\u6676\u6298\u9876","g3",18,6],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","steel",344,516],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","glass",116,58],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","silver",456,684],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","clear",36,34],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","slate",24,36],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","amber",16,24],["14 \u4E50 \xB7 \u5165\u53E3\u73BB\u7483","milk",48,72],["15 \u4E50 \xB7 \u91D1\u6811","grey",96,176],["15 \u4E50 \xB7 \u91D1\u6811","gold",512,768],["15 \u4E50 \xB7 \u91D1\u6811","glint",1312,1968],["15 \u4E50 \xB7 \u91D1\u6811","bulb",64,96],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","marble",88,156],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","joint",368,552],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","pine",352,528],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","leaf",136,204],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","jade",144,216],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","moss",72,108],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","slate",80,132],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","teal",38,64],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","granite",312,480],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","bronze",72,120],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","dust",38,64],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","ink",38,64],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","velvet",8,12],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","steel",840,1260],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","clear",52,42],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","amber",88,132],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","oak",72,108],["16 \u4E50 \xB7 \u95E8\u5385\u4E0E\u8FC7\u6E21","shale",24,36],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","marble",380,600],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","clear",32,16],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","steel",600,900],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","grey",3056,4584],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","amber",64,96],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","silver",48,72],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","slate",4504,6788],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","gold",8,12],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","white",926,1492],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","oak",1328,1992],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","ash",5664,8496],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","ochre",2560,3840],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","dust",3070,4612],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","navy",2806,4216],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","milk",160,240],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","teal",3166,4784],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","linen",13016,19524],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","mahogany",2624,3936],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","red",2456,3684],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","spine",3104,4656],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","bronze",640,992],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","pine",440,660],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","jade",200,300],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","leaf",112,168],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","moss",128,192],["20 \u56FE \xB7 \u4E00\u5C42\u9605\u89C8","granite",128,224],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","marble",372,588],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","clear",44,22],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","steel",1168,1752],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","milk",312,468],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","oak",1336,2004],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","ochre",2550,3832],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","fog",168,252],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","grey",3024,4536],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","amber",64,96],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","silver",48,72],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","slate",4320,6512],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","gold",8,12],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","white",928,1488],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","ash",5664,8496],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","navy",3052,4592],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","teal",3516,5288],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","dust",2926,4396],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","linen",13068,19616],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","mahogany",2440,3660],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","red",2496,3744],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","spine",3056,4584],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","bronze",640,992],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","pine",440,660],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","leaf",160,240],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","jade",152,228],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","moss",128,192],["21 \u56FE \xB7 \u4E8C\u5C42\u9605\u89C8","granite",128,224],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","marble",372,588],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","clear",40,20],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","steel",1160,1740],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","milk",312,468],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","oak",1336,2004],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","ochre",2422,3640],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","fog",168,252],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","grey",2952,4428],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","amber",64,96],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","silver",48,72],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","slate",4344,6548],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","gold",8,12],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","white",912,1464],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","ash",5664,8496],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","dust",3136,4704],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","navy",2904,4356],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","teal",3296,4944],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","spine",3072,4608],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","linen",13178,19788],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","mahogany",2728,4092],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","red",2248,3372],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","bronze",640,992],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","pine",440,660],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","moss",144,216],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","jade",136,204],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","leaf",160,240],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","granite",128,224],["22 \u56FE \xB7 \u4E09\u5C42\u9605\u89C8","ink",152,256],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","marble",372,588],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","clear",40,20],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","steel",1160,1740],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","milk",312,468],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","oak",1336,2004],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","ochre",142,220],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","fog",168,252],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","grey",544,816],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","amber",64,96],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","silver",48,72],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","slate",1928,2924],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","gold",8,12],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","white",966,1552],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","ash",5664,8496],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","navy",250,396],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","teal",838,1264],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","dust",792,1188],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","spine",640,960],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","linen",1280,1920],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","bronze",768,1184],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","pine",440,660],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","moss",136,204],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","leaf",160,240],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","jade",144,216],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","ink",76,128],["23 \u56FE \xB7 \u56DB\u5C42\u9605\u89C8","granite",128,224],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","marble",372,588],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","clear",40,20],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","steel",1160,1740],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","milk",312,468],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","oak",1176,1764],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","ochre",204,320],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","fog",168,252],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","grey",544,816],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","amber",64,96],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","silver",48,72],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","slate",1928,2924],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","gold",8,12],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","white",918,1480],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","ash",3264,4896],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","navy",244,380],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","dust",570,876],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","teal",392,588],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","spine",320,480],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","linen",640,960],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","bronze",448,704],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","pine",440,660],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","moss",216,324],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","jade",128,192],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","leaf",96,144],["24 \u56FE \xB7 \u4E94\u5C42\u9605\u89C8","granite",128,224],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","marble",16,24],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","clear",20,10],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","steel",672,1008],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","milk",152,228],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","oak",168,252],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","ochre",46,76],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","fog",168,252],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","slate",200,332],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","gold",8,12],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","white",198,352],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","ash",2400,3600],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","spine",320,480],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","linen",678,1024],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","bronze",448,704],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","teal",358,544],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","dust",434,672],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","granite",128,224],["25 \u56FE \xB7 \u516D\u5C42\u9605\u89C8","navy",38,64],["26 \u56FE \xB7 \u901A\u9AD8\u652F\u67F1","ochre",32,48],["26 \u56FE \xB7 \u901A\u9AD8\u652F\u67F1","white",160,288],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","umber",28,52],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","mahogany",120,180],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","wood",3472,5208],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","linen",112,168],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","oak",416,624],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","ash",432,648],["30 \u4E50 \xB7 \u6F14\u594F\u5927\u5385\u56F4\u62A4","amber",432,648],["31 \u4E50 \xB7 \u67CF\u6728\u821E\u53F0","stage",1358,2068],["31 \u4E50 \xB7 \u67CF\u6728\u821E\u53F0","oak",360,540],["31 \u4E50 \xB7 \u67CF\u6728\u821E\u53F0","gold",48,72],["31 \u4E50 \xB7 \u67CF\u6728\u821E\u53F0","ink",824,1236],["31 \u4E50 \xB7 \u67CF\u6728\u821E\u53F0","slate",272,408],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","mahogany",64,96],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","wood",56,84],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","silver",1100,1980],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","steel",1232,2156],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","ink",616,924],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","gold",168,252],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","glint",496,876],["32 \u4E50 \xB7 \u7BA1\u98CE\u7434","oak",408,612],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","mahogany",2304,3456],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","wine",3240,4860],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","ash",2712,4068],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","velvet",6960,10440],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","red",6136,9204],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","scarlet",7784,11676],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","umber",6960,10440],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","oak",1296,1944],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","wood",3960,5940],["33 \u4E50 \xB7 \u4E2D\u592E\u68AF\u7530","amber",120,180],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","mahogany",1824,2736],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","wine",2320,3480],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","ash",2e3,3e3],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","velvet",5488,8232],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","red",4640,6960],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","scarlet",6336,9504],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","umber",5488,8232],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","oak",928,1392],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","wood",5088,7632],["34 \u4E50 \xB7 \u73AF\u7ED5\u770B\u53F0","amber",144,216],["35 \u4E50 \xB7 \u53CD\u5C04\u677F\u4E0E\u540A\u67B6","mercury",768,1152],["35 \u4E50 \xB7 \u53CD\u5C04\u677F\u4E0E\u540A\u67B6","steel",528,792],["35 \u4E50 \xB7 \u53CD\u5C04\u677F\u4E0E\u540A\u67B6","bulb",192,288],["35 \u4E50 \xB7 \u53CD\u5C04\u677F\u4E0E\u540A\u67B6","slate",64,96],["35 \u4E50 \xB7 \u53CD\u5C04\u677F\u4E0E\u540A\u67B6","clear",168,252],["35 \u4E50 \xB7 \u53CD\u5C04\u677F\u4E0E\u540A\u67B6","silver",672,1008],["36 \u4E50 \xB7 \u5927\u5385\u5929\u82B1","linen",28,52],["36 \u4E50 \xB7 \u5927\u5385\u5929\u82B1","wood",128,192],["36 \u4E50 \xB7 \u5927\u5385\u5929\u82B1","bulb",1288,1932],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","marble",832,1248],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","grey",768,1152],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","amber",336,504],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","clear",100,50],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","steel",992,1488],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","silver",144,216],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","oak",144,216],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","wine",64,96],["37 \u4E50 \xB7 \u5185\u5ECA\u4E0E\u697C\u677F","mahogany",16,24],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","plaza",552,828],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","slate",48,72],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","grey",1008,1512],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","glass",1072,1608],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","silver",800,1200],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","steel",1680,2520],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","fog",960,1440],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","marble",1936,2904],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","ash",1664,2496],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","blue",32,48],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","asph",24,36],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","linen",544,816],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","white",512,768],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","ash",19192,29588],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","clear",1012,1370],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","steel",6456,9780],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","oak",9848,15572],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","oat",6804,11940],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","strip",7680,12312],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","dust",8920,14244],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","granite",2576,4492],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","ink",2214,3844],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","dusk",3912,5868],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","paper",7976,13584],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","sienna",4760,7208],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","linen",8784,13304],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","navy",4714,7184],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","slate",2272,3764],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","ochre",4740,7208],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","teal",9382,14492],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","marble",1712,2736],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","grey",1152,1728],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","amber",288,432],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","silver",224,336],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","bronze",7240,11664],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","wood",1008,1512],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","stage",16,24],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","peacock",3944,5916],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","mahogany",16,24],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","white",4086,6192],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","milk",2680,4392],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","spine",2352,3528],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","pine",2464,3696],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","leaf",928,1392],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","moss",776,1164],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","apricot",1344,2520],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","jade",760,1140],["48 \u4E66\u57CE \xB7 \u5185\u8857\u4E0E\u770B\u53F0","joint",1064,1596],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","oat",1312,2128],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","paper",1416,2360],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","peacock",1380,2176],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","clear",280,140],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","steel",1872,2808],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","oak",2336,3780],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","wood",312,468],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","slate",696,1160],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","navy",1452,2264],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","granite",624,1092],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","bronze",624,1100],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","teal",1722,2892],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","dust",1650,2652],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","ink",408,680],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","ochre",1204,1868],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","linen",1248,1928],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","white",1254,1952],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","marble",552,828],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","grey",544,816],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","amber",144,216],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","silver",96,144],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","strip",4208,6536],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","blue",96,188],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","apricot",776,1368],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","sienna",1056,1640],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","ash",864,1488],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","clay",160,288],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","stage",352,672],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","jade",96,176],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","moss",96,176],["49 \u5317\u533A \xB7 \u7AE5\u4E66\u4E0E\u5149\u73AF","dusk",320,480],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","amber",128,192],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","wood",16,24],["40 \u4E66\u57CE \xB7 \u4E2D\u5FC3\u57CE","milk",1632,2448],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","plaza",40,60],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","grass",112,168],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","bark",7992,12960],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","pine",2096,3668],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","jade",3024,5300],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","leaf",2160,3780],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","lime",560,980],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","moss",2688,4704],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","g1",1136,568],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","steel",9912,14868],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","marble",1248,1872],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","grey",1744,2616],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","amber",512,768],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","clear",208,104],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","silver",2968,4452],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","fog",80,120],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","bronze",480,720],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","blue",96,144],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","linen",96,144],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","wood",96,144],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","oak",448,672],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","slate",1344,2352],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","milk",2112,3504],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","joint",2288,3432],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","granite",32,48],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","joint",912,1368],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","grey",288,432],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","grass",288,432],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","oak",288,432],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","bark",23532,38160],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","pine",6336,11124],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","jade",8488,14872],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","leaf",6464,11312],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","moss",8720,15288],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","lime",1584,2772],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","ink",800,1440],["42 \u8BD7\u4E66\u793C\u4E50 \xB7 \u6797\u4E0B","milk",800,1440],["43 \u5929\u7C41\u4E4B\u97F3 \xB7 \u610F\u8C61","shale",8,12],["43 \u5929\u7C41\u4E4B\u97F3 \xB7 \u610F\u8C61","grey",8,12],["43 \u5929\u7C41\u4E4B\u97F3 \xB7 \u610F\u8C61","bronze",218,376],["43 \u5929\u7C41\u4E4B\u97F3 \xB7 \u610F\u8C61","pine",20,36],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","pine",24,36],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","grass",196,336],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","moss",224,384],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","jade",252,432],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","shale",16,24],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","bronze",478,796],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","gold",72,108],["43 \u5E7F\u573A \xB7 \u4E09\u4EF6\u4F5C\u54C1","ash",256,384],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","marble",512,768],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","clear",512,256],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","steel",2816,4608],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","grass",384,512],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","oak",576,864],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","bark",1332,2160],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","leaf",464,812],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","pine",368,644],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","moss",288,504],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","jade",576,1008],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","lime",32,56],["46 \u65B9\u5706\u5929\u4E95 \xB7 \u4E0B\u6C89\u5EAD\u56ED","ash",320,480],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","slate",6200,10332],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","white",1216,2048],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","granite",4128,7224],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","bronze",4128,7224],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","ink",1734,2916],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","silver",16,24],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","navy",1672,2816],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","oak",86,156],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","wood",8,12],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","ochre",1254,2112],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","linen",1330,2240],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","dust",1216,2048],["44 \u5468\u672B \xB7 \u8857\u5934\u7434\u58F0","teal",1406,2368],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","slate",720,1200],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","teal",342,576],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","granite",480,840],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","bronze",480,840],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","white",152,256],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","ochre",190,320],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","navy",190,320],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","linen",114,192],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","dust",114,192],["45 \u6811\u836B \xB7 \u6563\u6B65\u7684\u4EBA","ink",38,64],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","ash",56,84],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","granite",8,12],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","clear",120,108],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","steel",2184,3492],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","marble",1056,1740],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","grey",1848,2808],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","amber",384,576],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","silver",96,144],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","oak",1664,2496],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","linen",1872,2808],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","wood",1024,1648],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","fog",16,24],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","mahogany",16,24],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","ink",584,948],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","teal",2040,3068],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","navy",1536,2308],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","bronze",164,284],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","ochre",1732,2668],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","bulb",140,252],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","red",1696,2544],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","spine",1664,2496],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","dust",1488,2232],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","milk",312,540],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","jade",120,180],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","pine",176,264],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","leaf",64,96],["47 \u65E7\u4E66\u5427 \xB7 \u897F\u7A97","moss",56,84],["41 \u5C4B\u9876\u82B1\u56ED \xB7 \u4E66\u57CE","paper",48,24],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","glint",5972,5912],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","milk",1516,1476],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","milk",5972,5912],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","slate",5972,5912],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","glint",5540,5468],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","milk",1928,1864],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","milk",5540,5468],["06 \u9986\u540D \xB7 \u53CC\u8BED\u6807\u8BC6","slate",5540,5468]]];var Th=["./view0.jpg","./view1.jpg","./view2.jpg"];var Ah=["./view0.mp3","./view1.mp3"];var j=i=>document.getElementById(i),vn=(...i)=>new L(...i),w2=vn(0,0,1),Ot=j("stage"),nt=new Nt(49,1,.055,1400),mn=new ma,ei=vn();nt.up.copy(w2);var Vt;var Ei=0,Bn=!1,Ga=!1,Wa=0,Xa=!0;var Et=0,dt=0,ii=0;var E2=1,Tt=!0,Is,Wi;var Ht=new Set,jt=new Map,gr=[],ig=vn(),Pn=new er(16773339,2),lr=new Ea(15333119,16111807,1.9),bl=new er(16773071,.5),Bh=[0,22,15,9,4],zh=[],Ba=(i,e)=>j(i).classList.toggle("on",!!e),Fh,pn=!!((Fh=globalThis.matchMedia)!=null&&Fh.call(globalThis,"(pointer:coarse), (max-width:850px)").matches),Xi=!1,za=!1,Fn=!1,Mt=null,Gt=null,Gi=null,fr=null,kh=[];function Vh(i){let[e,t,n]=i,s=je(e),r=e>61.6&&e<144.4&&t>-201.4&&t<-138.6,a=-6.2;if(t>=-54.05&&t<=41&&s<=144){if(t>=-34||s<82)a=0;else if(s<=105.4&&t>=-51){let u=s-82;a=-1.55*(Math.floor(u/5.85)+gn(1,u%5.85/4.3))}}return n>=5.77&&(za=!0),(!(s>=12&&s<=16&&t<-107.6&&t>=-114||t<=-114&&t>=-224&&s<=185||s>=185&&s<=253&&je(t+169)<9)||Bn||Ei===4)&&(za=!1),za?(Fn=!1,i[2]=Lt(n,5.8,560),i):((!r||n>=-6.19)&&(Fn=!1),r&&n<-6.19&&It(e-100,t+169)<11.6&&(Fn=!0),Fn&&It(e-100,t+169)>=11.6&&n>-8.42&&(Fn=!1,n=-6.2),Fn&&(a=-11.6),i[2]=Lt(n,a,560),i)}function _r(){let i=ne[2];Vh(ne),i!==ne[2]&&(ot=ne[2]+1.64)}function Cs(i){Ft&&qi(Ft),Xi=i,document.body.classList.toggle("clean",i);for(let e of kh)e.visible=!i;for(let e of gr)e.userData.id===6&&(e.visible=!i);Ht.clear(),Mt=Gt=null,__resetJoy(),jt.clear(),Gi=null,Tt=!0}var Hh=-1e5;function __resetJoy(){let e=j("joy"),t=j("joy-knob");e&&e.classList.remove("on"),t&&(t.style.transform="")}function T2(i){var s;i.pointerType==="touch"&&(Hh=performance.now());let e=i.clientX,t=i.clientY,n=i.pointerId;if(Ft&&qi(Ft),(s=Ot.setPointerCapture)==null||s.call(Ot,n),jt.size>=2)return;jt.set(n,[e,t,e,t,performance.now()]),Xi&&jt.size===1?fr=setTimeout(()=>{jt.has(n)&&Cs(!1)},750):clearTimeout(fr)}function A2(i){let e=i.pointerId,t=jt.get(e);(Mt==null?void 0:Mt.id)===e&&(Mt=null),(Gt==null?void 0:Gt.id)===e&&(Gt=null),t&&(clearTimeout(fr),jt.delete(e),i.type==="pointerup"&&i.pointerType==="touch"&&performance.now()-t[4]<300&&It(t[2]-t[0],t[3]-t[1])<16&&(Gi&&performance.now()-Gi.t<380&&It(Gi.x-t[0],Gi.y-t[1])<48?(Xi?Cs(!1):tf(i),Gi=null):Gi={x:t[0],y:t[1],t:performance.now()}))}function C2(i){for(let e of[Mt,Gt])if(e&&e.id===i.pointerId)return e.u=Lt((i.clientX-e.x)/49,-1,1),e.v=Lt((e.y-i.clientY)/49,-1,1),Rt&&It(e.u,e.v)>.1&&zn(),!0;return!1}function R2(i){if(!Mt&&!Gt||Rt||Ne)return;let e=(lt?gn(52,7.2+_n(0,ot-30)*.48):3.8)*i,t=a=>je(a)>.08?(a>0?1:-1)*(.38*je(a)+.62*a*a)*e:0,n=t((Mt==null?void 0:Mt.v)||0),s=t((Mt==null?void 0:Mt.u)||0),r=t((Gt==null?void 0:Gt.v)||0);(n||s||r)&&Ll(n,s,r)}var dr={value:0},Gh={value:0},Ml=[],On,Wh,xl=-100;function P2(i){i.onBeforeCompile=e=>{e.uniforms.uGust=dr,e.uniforms.uTime=Gh,e.vertexShader=`uniform float uGust,uTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float a=position.x*.084+position.y*.061-uTime*2.2;
 float d=(.27*sin(a)+.088*sin(1.81*a+position.z*.77)+.045*cos(position.x*1.3-uTime*4.2))*uGust;
 transformed.xy+=vec2(d,d*.44);
 transformed.z+=.21*d;`)},i.customProgramCacheKey=()=>"leaves"}function I2(){for(let e of[-1,1])for(let t of[48,84,132,168])for(let n of[-156.7,-181.3]){let s=new gt(new ki(2.25,1.02,12,3),new xi({color:t===48||t===126?12079158:15120220,side:on}));s.position.set(e*(t-1),n===-156.7?-156:-182,10.16),s.frustumCulled=!1,mn.add(s),Ml.push(s)}let i=new Ma(1);On=new _a(i,new xi({color:16777215}),pn?95:186),On.frustumCulled=!1;for(let e=0;e<On.count;e++)On.setColorAt(e,new Re([14724175,9215827,14256452,12627293][e%4]));mn.add(On)}var or=new bt;function L2(i){let e=St===4;if(!e&&!dr.value&&xl>=0){if(Tt)for(let a of Ml)a.visible=!Bn;return}if(e&&i-xl<(pn?40:28)&&!Tt)return;xl=i;let t=i*.001,n=e?.85+.27*xt(t*1.35)+.19*xt(t*2.9):0;dr.value=n,Gh.value=t;for(let a of Ml){a.visible=!Bn;let o=a.geometry.attributes.position;for(let u=0;u<o.count;u++){let l=u%13/12,c=Math.floor(u/13)/3,h=xt(7*l-5*t+a.position.x*.11+c*.44);o.setXYZ(u,l*(e?2.06:.49),l*(.18+n*(.5+.32*h)),-c-l*(e?.12+.18*h:1.44))}o.needsUpdate=!0}let s=Ne?nt.position:vn(ne[0],ne[1],ot),r=s.z>6;if(On.visible=e&&Cl()&&s.z<70,On.visible){let a=r&&s.y<-114?6.02:s.y<-54?-6.05:.17;for(let o=0;o<On.count;o++){let u=o*2.399,l=t*(5.1+o%5*.53)+o*71.89+xt(t*1.35)*.88,c=s.x+((l-s.x)%64+64)%64-32,h=s.y+((u*12.89+l*.33-s.y)%54+54)%54-27+xt(u+2*t),d=a+.09+(o%13*.74+1.3)*(.5+.5*xt(u+t*1.37))**2;or.position.set(c,h,d),or.rotation.set(2*t+u,5*t+u,u+t*3.61);let m=.065+.016*(o%6);or.scale.set(m,.47*m,.1*m),or.updateMatrix(),On.setMatrixAt(o,or.matrix)}On.instanceMatrix.needsUpdate=!0}Tt=!0}function D2(){Vt=new da({antialias:!pn,alpha:!0,powerPreference:"high-performance"}),Vt.setPixelRatio(Math.min(devicePixelRatio,pn?1.22:1.5)),Ot.appendChild(Vt.domElement),Vt.shadowMap.enabled=!pn,Vt.shadowMap.type=Ca,Vt.shadowMap.autoUpdate=!1,Pn.position.set(85,-135,163),Pn.castShadow=!0,Pn.shadow.mapSize.set(2048,2048),Object.assign(Pn.shadow.camera,{near:.3,far:550,left:-238,right:238,bottom:-226,top:226}),Pn.shadow.normalBias=.048,Pn.shadow.bias=-12e-5,Pn.shadow.camera.updateProjectionMatrix(),bl.position.set(-.3,.5,.57),lr.position.set(0,0,1),mn.add(Pn,lr,bl);let i=yh(globalThis.sceneBytes||Xh(j("mesh").textContent));globalThis.sceneBytes=null,j("mesh").remove();let[e,t]=Eh,n=0;for(let[s,r,a,o]of t){let u=new fn;u.setAttribute("position",new Ct(new Float32Array(i.buffer,i.byteOffset+n,a*3),3)),n+=12*a,u.setIndex(new Ct(new Uint32Array(i.buffer,i.byteOffset+n,o*3),1)),n+=12*o,u.computeVertexNormals();let[l,c=1,h=0,d=0]=e[r],m=c<1,_=parseInt(s),y=_>=30&&_<=36,p=new(pn?Sa:Ms)({color:"#"+l,...pn?{}:{roughness:m?.19:h?.31:.76,metalness:h*.46,flatShading:!0},side:on,transparent:m,opacity:c,depthWrite:!m,polygonOffset:m,polygonOffsetFactor:1,polygonOffsetUnits:1});["moss","leaf","pine","jade","lime"].includes(r)&&[2,41,42,46].includes(_)&&P2(p),p.forceSinglePass=!0;let f=new gt(u,p);f.userData={id:_,k:r,glass:m,e:d,hall:y,g:s,orig:p.color.clone()},f.castShadow=!m&&_!==3&&_!==11&&_!==36&&_!==13&&_!==44&&r!=="bulb"&&r!=="milk",f.receiveShadow=!m&&_!==3,mn.add(f),gr.push(f)}if(n!==i.length)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");for(let[s,r,a,o,u,l]of[[33,0,12,32,16756811,320],[-32,1,14,35,14678015,116],[103,5,15,25,16765587,367],[80,0,21,35,16756085,190]]){let c=new js(u,l,o,1.9);c.position.set(s,r,a),mn.add(c)}}function Xh(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<t.length;n++)t[n]=e.charCodeAt(n);return t}var Bt=2,St=0,ti=2,ni=0,wi=!1,Sl=.64,ct,qh=[],ka,Yh=!1,ne=[0,0,0],Ne=!1,Rt=null,ur=1,ot=0,Va=0,Ft="",Ch,Rs;var Pt=!1,Rh=0,Ls=0,pr=!1,{sin:xt,cos:en,atan2:Ln,hypot:It,min:gn,max:_n,abs:je,PI:kt,round:Tl}=Math,Lt=(i,e,t)=>gn(t,_n(e,i)),Zh=["\u6E05\u6668","\u65E5\u95F4","\u66AE\u8272","\u591C\u95F4"],Jh=["\u6674","\u591A\u4E91","\u8584\u96FE","\u7EC6\u96E8","\u6709\u98CE"],Al=["\u6625","\u590F","\u79CB","\u51AC"],Cl=()=>{let[i,e,t]=Ne?nt.position.toArray():[ne[0],ne[1],ot];return e<-113.8&&e>-224&&je(i)<185&&t<5.7?!1:!(e>-34&&e<38&&je(i)>18&&je(i)<144&&t<34)};function si(i){j("hint").textContent=i,j("hint").hidden=!1,clearTimeout(Ch),Ch=setTimeout(()=>j("hint").hidden=!0,2700)}function Ya(){if(!Yh)return;let i=Cl(),e=Ne?30:It(ne[0]-70,ne[1]+88,ne[2]+6),t=ni&&i&&e<145,n=wi?Sl:0;for(let[s,r,a,o]of qh){let u=s?t?.25+.75*Math.exp(-e/42):0:t?0:1,l=n*u*(s?.56:1.1)*(i?1:.67)*[.78,1,.88,.63][Bt];r.gain.setTargetAtTime(l,ct.currentTime,.63),a.frequency.setTargetAtTime([5400,9100,4650,2900][Bt]*[1,.79,.57,.59,.92][St]*[1.04,1.32,.91,.71][ti]*(i?1:.62),ct.currentTime,.7),o.playbackRate.setTargetAtTime([.96,1.01,1,.929][Bt]*[1,1.055,.98,.935][ti]*[1,.987,.965,.945,.99][St],ct.currentTime,1.15)}Wh.frequency.setTargetAtTime(St===4?520+dr.value*320:2700,ct.currentTime,.22),ka.gain.setTargetAtTime(n*(St===3?i?.115:.043:St===4?(i?.25:.037)*_n(.18,dr.value):0),ct.currentTime,.44)}async function U2(){wi=!wi,Ba("music",wi),j("music").textContent=wi?"\u266B \u6682\u505C":"\u266B \u5F00\u542F\u914D\u4E50";try{if(!ct){ct=new(window.AudioContext||window.webkitAudioContext);let i=ct.resume();await Promise.all(Ah.map(async(r,a)=>{let o=await ct.decodeAudioData(r.endsWith(".mp3")?await(await fetch(r)).arrayBuffer():Xh(r).buffer),u=o.length,l=Tl(o.sampleRate*(a?2:3)),c=ct.createBuffer(1,u-l,o.sampleRate),h=c.getChannelData(0),d=o.getChannelData(0);h.set(d.subarray(l));for(let p=0;p<l;p++){let f=kt*.5*p/l;h[u-2*l+p]=d[u-l+p]*en(f)+d[p]*xt(f)}let m=ct.createGain(),_=ct.createBiquadFilter(),y=ct.createBufferSource();m.gain.value=0,_.type="lowpass",_.Q.value=.38,y.buffer=c,y.loop=!0,y.connect(_).connect(m).connect(ct.destination),y.start(),qh.push([a,m,_,y])}));let e=ct.createBufferSource(),t=ct.createBuffer(1,ct.sampleRate*6,ct.sampleRate),n=t.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()-.5;let s=ct.createBiquadFilter();s.type="lowpass",Wh=s,s.frequency.value=2700,e.buffer=t,e.loop=!0,ka=ct.createGain(),ka.gain.value=0,e.connect(s).connect(ka).connect(ct.destination),e.start(),await i,Yh=!0}wi&&await ct.resume(),Ya(),wi||setTimeout(()=>{wi||ct.suspend()},1800)}catch(i){j("music").textContent="\u914D\u4E50\u4E0D\u53EF\u7528",si("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u7801\u97F3\u4E50"),console.warn(i)}}function Qt(i,e,t,n,s,r=0,a="#fff2bf"){let o=document.createElement("canvas");o.width=pn?512:1024,o.height=pn?64:128;let u=o.getContext("2d");pn&&u.scale(.5,.5),u.fillStyle=a,u.font='600 78px "PingFang SC",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(i,512,65,985);let l=new ba(o);l.colorSpace=hn;let c=new gt(new ki(s,s/8),new xi({map:l,transparent:!0,depthWrite:!1,side:on}));c.rotation.order="ZXY",c.rotation.x=kt/2,c.rotation.z=r,c.position.set(e,t,n),mn.add(c),kh.push(c)}function N2(){I2();for(let t of[-1,1]){let n=-t*kt/2;Qt(t<0?"\u665A \u516B \u70B9   \xB7   \u57CE \u5E02 \u8BB2 \u5802":"\u4E66 \u9999 \u6DF1 \u5733   \xB7   \u9605 \u8BFB \u5206 \u4EAB",43.64*t,-169,-1.42,10.7,n),Qt(t<0?"SHENZHEN   /   OPEN STAGE":"BOOK CITY   /   READING",43.63*t,-169,-2.48,6.4,n);for(let s of[-1,1])for(let[r,a]of[30,44,66,80,94,108,122,136,150,164].entries())if(!(r<2&&s===1))for(let o of[0,1])(o?r%3===2&&s>0:![0,1,2,3,6,7,9].includes(r))||Qt(["\u5496 \u5561   C A F \xC9","\u6587  \u521B  \u96C6","\u4E66 \u4E0E \u8BBE \u8BA1","\u8336  \u7A7A  \u95F4"][(r+1-o+(t>0?1:0))%4],a*t,-169+(20.75+o)*s,(o?-.2:-6.2)+3.99,7.6,s===1?0:kt)}Qt("\u7AE5  \u4E66   \xB7   \u9605  \u8BFB  \u5C9B",61.3,-169,-8.98,12,kt/2),Qt("24 \u5C0F \u65F6 \u4E66 \u5427",0,-113.75,3.52,12,kt),Qt("24 HOUR BOOKSTORE",0,-113.74,2.7,8,kt),Qt("\u661F \u5149  \xB7  \u591C \u8BFB",0,-126.61,2.1,6.3,kt),Qt("C O F F E E",10.5,-125.73,2.22,4.8,kt),Qt("24 \u5C0F\u65F6\u4E66\u5427   \u2197",32,-125.9,1.45,7,kt);for(let[t,n]of[[23,"\u5929 \u7C41 \u4E4B \u97F3"],[-23,"\u97EC"],[130,"\u56DB \u624B \u8054 \u5F39"]])Qt(n,t,-65.65,-5.94,2.6);for(let[t,n]of[[0,-118],[11,-119],[-11,-119]]){let s=new js(16764812,36,10,1.8);s.position.set(t,n,2.85),mn.add(s)}for(let t of[-1,1]){Qt("\u6DF1 \u5733 \u4E66 \u57CE \xB7 \u4E2D \u5FC3 \u57CE",50*t,-112.96,.02,20,kt),Qt("SHENZHEN BOOK CITY",50*t,-112.95,-1.28,10,kt);for(let n of[33,171]){let s=n*t;for(let a of[-175,-163]){let o=new gt(new yi(.19,.19,4.95),new Ms({color:4215897}));o.position.set(s,a,8.28),mn.add(o)}let r=new gt(new yi(.25,12,1.62),new Ms({color:2441546}));r.position.set(s,-169,10.14),mn.add(r);for(let a of[-1,1])Qt(a>0?"\u2191  \u83B2\u82B1\u5C71\u516C\u56ED   LIANHUASHAN":"\u2191  \u5E02\u6C11\u4E2D\u5FC3   CIVIC CENTER",s-.14*a,-169,10.13,11,-a*kt/2)}}for(let t=0;t<6;t++)for(let n of[1])Qt("0"+(t+1)+" F",-46-18*t,-25.69*n*(n==1,1),2.23+5.2*t,2.1,kt);let i=new Float32Array(1800*6);for(let t=0;t<i.length;t+=6){let n=Math.random()*54-27,s=Math.random()*54-27,r=Math.random()*32-14;i.set([n,s,r,n+.04,s+.03,r-.59],t)}let e=new fn;e.setAttribute("position",new Ct(i,3)),Rs=new ya(e,new Ks({color:14806776,transparent:!0,opacity:.42,depthWrite:!1})),mn.add(Rs)}var F2=[["#86aec3","#ffe3bb",15259848,16767659,1.54,1.86,.22],["#6ca9dc","#f0f2e7",14477549,16774366,1.75,2.32,.03],["#585c88","#f5aa80",12948369,16756850,1.04,1.56,.68],["#081629","#203355",2373205,11717119,.48,.47,1]];function vr(){let[i,e,t,n,s,r,a]=F2[Bt],o=[0,.61,.43,.69,.12][St],u=l=>"#"+new Re(l).lerp(new Re(Bt===3?2503498:Bt===2?9143700:10794175),o).getHexString();Ot.style.background="linear-gradient("+u(i)+","+u(e)+" 61%,"+u(e)+")",mn.fog=new pa(u(t),[.00128,.00173,.0059,.00335,.0015][St]*(Ne?.69:1)),Pn.position.set(Bt===0?52:-95,Bt<2?-148:105,[90,183,68,118][Bt]),Pn.intensity=r*[1,.35,.5,.18,.87][St],Pn.color.set(n),lr.intensity=s*(1+.11*o),lr.color.set([16118527,15070719,12504571,9285870][Bt]),lr.groundColor.set([16768453,16770504,16758418,13276816][Bt]),bl.intensity=.48-a*.27;for(let l of gr){let{id:c,k:h,glass:d,e:m,hall:_,g:y,orig:p}=l.userData,f=l.material;l.visible=!(c===6&&Xi||Bn&&[11,13,36,41].includes(c)||Ga&&[12,14].includes(c)||c===44&&!ni),f.color.copy(p),f.emissive.copy(p),f.emissiveIntensity=m?m*(.31+a):_?.19+a*.18:[15,16,37,40].includes(c)||c>=20&&c<30?.07+.31*a:.012+a*.036,["pine","moss","leaf","jade","grass","lime"].includes(h)&&c!==43&&f.color.lerp(new Re([10467929,1796429,12886095,9016458][ti]),[.35,.43,.22,.49][ti]),h==="plaza"&&St===3&&f.color.multiplyScalar(.62),d&&[12,13,14,40].includes(c)&&(f.emissive.set(y.includes("\u56FE")?9162745:16758360),f.emissiveIntensity=a*(y.includes("\u56FE")?.68:1.15)),["glint","gold"].includes(h)&&(f.emissiveIntensity=.16+a),c===47&&d&&(f.opacity=.16,f.emissiveIntensity=.035),c>=48&&!d&&!m&&(f.emissiveIntensity=.24+a*.38,f.emissive.multiply(new Re(16769724))),c===47&&!d&&!m&&(f.emissiveIntensity=.14+a*.38,f.emissive.multiply(new Re(16768161))),c===3&&f.color.multiplyScalar(1-.77*a)}Vt.clippingPlanes=Ei?[new Sn(vn(0,0,-1),Bh[Ei])]:[],Vt.shadowMap.needsUpdate=!0,Tt=!0,j("env").textContent=Zh[Bt]+" \xB7 "+Jh[St],Ya(),Us()}function Us(){Qh(),j("tag").textContent=Al[ti]+"\u5B63  /  "+(ni?"\u5468\u672B":"\u5DE5\u4F5C\u65E5")+"  /  "+(Ne?"\u9E1F\u77B0":pr?"\u5B9A\u70B9\u73AF\u89C6":Rt?"\u6CBF\u8DEF\u8D70":"\u6B65\u884C"),j("move").hidden=pr||Ne||Pt,j("pins").hidden=!(Ne||wt)||Pt||!Xa,j("play").textContent=Rt?"\u505C\u5728\u8FD9\u91CC":"\u5E26\u6211\u8D70",j("back").hidden=!Pt}function Ph(i,e){j(i).innerHTML=e.map(([t],n)=>'<option value="'+n+'">'+String(n+1).padStart(2,"0")+"\u3000"+t+"</option>").join("")}function qi(i){Ft=Ft===i?"":i;let e=j("panel");if(e.hidden=!Ft,!Ft)return;let t=(n,s,r)=>"<label>"+n+'</label><div class="row">'+s.map((a,o)=>'<button data-a="'+n+'" data-i="'+o+'" class="'+(r===o?"on":"")+'">'+a+"</button>").join("")+"</div>";e.innerHTML='<button style="float:right;padding:4px 9px" id="x">\u5173\u95ED</button><small>SHENZHEN\u3000/\u3000FUTIAN</small><h2>'+(Ft==="env"?"\u4E00\u65E5\u5149\u666F":"\u5EFA\u7B51\u5256\u9762")+"</h2>"+(Ft==="env"?t("\u8BB0\u5FC6",["\u590F\u65E5\u81EA\u4E60","\u79CB\u6668","\u5468\u672B","\u591C\u8BFB"],-1)+t("\u5149\u7EBF",Zh,Bt)+t("\u5929\u6C14",Jh,St)+t("\u5B63\u8282",Al,ti)+t("\u5E7F\u573A",["\u5DE5\u4F5C\u65E5","\u5468\u672B"],ni)+'<label>\u914D\u4E50\u97F3\u91CF</label><input aria-label="\u97F3\u91CF" type="range" min="0" max="100" value="'+Tl(Sl*100)+'"><p>\u5DE5\u4F5C\u65E5\u542C\u5F26\u4E50\uFF0C\u5468\u672B\u8D70\u8FD1\u8857\u5934\u6F14\u51FA\u65F6\u6362\u6210\u5409\u4ED6\u548C\u5C0F\u63D0\u7434\u3002\u7EC6\u96E8\u91CC\u6709\u96E8\u58F0\u3002\u6709\u98CE\u65F6\uFF0C\u770B\u6811\u68A2\u3001\u98D8\u53F6\u548C\u5C4B\u9876\u7684\u65D7\u5E1C\uFF0C\u8D70\u8FDB\u5BA4\u5185\u98CE\u58F0\u4F1A\u53D8\u8F7B\u3002</p>':t("\u5C4B\u9876",["\u663E\u793A","\u9690\u85CF"],+Bn)+t("\u5E55\u5899",["\u663E\u793A","\u9690\u85CF"],+Ga)+t("\u6C34\u5E73\u5256\u5207",["\u5B8C\u6574","22m","15m","9m","4m"],Ei)+t("\u5730\u70B9\u6807\u8BB0",["\u663E\u793A","\u9690\u85CF"],+!Xa)+t("\u539F\u7248\u6E32\u67D3\u56FE",["\u5916\u89C2","\u56FE\u4E66\u9986","\u97F3\u4E50\u5385"],-1)+"<p>\u5728\u5F53\u524D\u4F4D\u7F6E\u5207\u6362\u5256\u9762\uFF0C\u9009\u65B0\u5730\u70B9\u4F1A\u8FD8\u539F\u5EFA\u7B51\u3002\u539F\u7248\u6E32\u67D3\u56FE\u4E3A\u9759\u5E27\uFF0C\u5207\u6362\u5929\u6C14\u65F6\u8FD4\u56DE\u4E09\u7EF4\u3002</p>"),j("x").onclick=()=>qi(Ft),Ft==="env"&&(e.querySelector("input").oninput=n=>{Sl=n.target.value/100,Ya()});for(let n of e.querySelectorAll("[data-i]"))n.onclick=()=>{let s=+n.dataset.i,r=n.dataset.a;switch(Pt=!1,j("poster").hidden=!0,Vt.domElement.hidden=!1,r){case"\u5149\u7EBF":Bt=s;break;case"\u5929\u6C14":St=s;break;case"\u5B63\u8282":ti=s;break;case"\u5E7F\u573A":ni=s;break;case"\u8BB0\u5FC6":[Bt,St,ti,ni]=[[1,0,1,0],[0,2,2,0],[2,0,2,1],[3,3,2,0]][s],un([4,11,12,22][s]);break;case"\u5C4B\u9876":Bn=!!s;break;case"\u5E55\u5899":Ga=!!s;break;case"\u6C34\u5E73\u5256\u5207":Ei=s;break;case"\u5730\u70B9\u6807\u8BB0":Xa=!s;break;case"\u539F\u7248\u6E32\u67D3\u56FE":zn(),Pt=!0,j("poster").src=Th[s],j("poster").hidden=!1,Vt.domElement.hidden=!0;break}vr();let a=Ft;Ft="",qi(a)}}function zn(){Rt&&(j("note").textContent="\u5DF2\u505C\u4E0B\u3002\u62D6\u52A8\u8F6C\u5934\uFF0C\u7528 WASD \u7EE7\u7EED\u8D70\u3002"),Rt=null,Ls=0,Ht.clear(),Us(),Tt=!0}function Rl(){zn(),za=Fn=!1,Mt=Gt=null,__resetJoy(),pr=!1,Pt=!1,j("poster").hidden=!0,Vt.domElement.hidden=!1,Bn=Ga=!1,Ei=0,Ne=!1,E2=1,jt.clear()}function un(i){Rl(),Wa=i,j("loc").value=i;let[e,t,n,s]=Fa[i];pn&&i===0&&(s="\u5DE6\u4E0B\u6447\u6746\u79FB\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u8F6C\u5934\uFF0C\u53F3\u4E0B\u5347\u964D\uFF0C\u53CC\u51FB\u5EFA\u7B51\u76F4\u63A5\u98DE\u5165\u3002"),wt=i===0||i===18,lt=!0,i===12&&(ni=1),ne=t.slice(),Fn=ne[2]<-6.25,wt&&(ne[2]-=1.64),ot=ne[2]+1.64,jh(n),wt||Za(i>=13&&i<=17||i>=21?2:i===6||i===7||i===8||i===9||i===10||i===20?1:0),j("place").textContent=e,j("note").textContent=s,vr(),Yi()}function $h(i,e,t=!1){t||(Rl(),lt=!1,wt=!1,e.includes("\u6F14\u51FA")&&(ni=1),ne=i[0].slice(),ot=ne[2]+1.64);let n=i.slice(1).map(s=>s.slice());n.length!==0&&(Rt={q:n,name:e},dt=Ln(n[0][1]-ne[1],n[0][0]-ne[0]),Et=0,j("place").textContent=e,j("note").textContent="\u62D6\u52A8\u81EA\u7531\u8F6C\u5934\uFF0C\u7528 WASD \u63A5\u624B\u3002\u518D\u70B9\u4E00\u6B21\u53EF\u505C\u5728\u539F\u5730\u3002",t||vr(),Us(),Yi())}function Ih(i=!1){let[e,t]=Na[+j("route").value],n=t[0].slice(),s=[n.slice()];for(let[r,a]of t.slice(1)){if(!As(n,r-n[0],a-n[1],!1)){si("\u8DEF\u7EBF\u9047\u5230\u969C\u788D");return}s.push(n.slice())}$h(i?s.reverse():s,(i?"\u53CD\u5411 \xB7 ":"")+e)}function Kh(){let[i,e,t]=ne,n=-i;if(Ne||Pt||Rt||pr||lt)return null;if(n>=43&&n<=137&&e>=-25.63&&e<=-18.12){let s=Lt(Math.floor((n-43)/18),0,5),r=n-43-s*18;if(e>-20&&je(r-2)>1.6)return null;let a=r<=4;return[a&&s===0?null:[[-n,-23],[-45-18*(a?s-1:s),-23]],s===5?null:[[-n,-23],[-63-18*s,-23]]]}if(i>=45.38&&i<=56.62&&e<=-2.6&&e>=-23.6){let s=Na[5][1].slice(7,13),r=s.findIndex(([a,o])=>je(i-a)<1.6&&je(e-o)<2.2);if(r>=0)return[r<=0?null:s.slice(0,r+1).reverse().slice(0,r%2?2:3),r>=5?null:s.slice(r,r+(r%2?3:2))];for(let a=0;a<3;a++)if(je(i-47-a*4)<1.6&&e<=-7&&e>=-20)return[[s[2*a]],[s[2*a+1]]]}return null}function Lh(i){var n;let e=(n=Kh())==null?void 0:n[i];if(!e)return;let t=ne.slice();for(let[s,r]of e)if(!As(t,s-t[0],r-t[1],!1)){si("\u8BF7\u5148\u8D70\u5230\u53F0\u9636\u4E2D\u592E");return}e=e.filter(([s,r])=>It(s-ne[0],r-ne[1])>.01),$h([ne,...e],i?"\u6CBF\u68AF\u4E0A\u697C":"\u6CBF\u68AF\u4E0B\u697C",!0)}function Yi(){nt.fov=wt?2*Math.atan(.5/_n(.46,gn(1,nt.aspect/1.6)))*180/kt:nt.aspect<1?86:70,nt.updateProjectionMatrix(),Tt=!0}function cr(){Is=Ot.clientWidth||1,Wi=Ot.clientHeight||1,nt.aspect=Is/Wi,Vt.setSize(Is,Wi),Yi()}var yl=null,lt=!0,wt=!0,In=0,Ds=[0,0,1],Ha=[null,null,null],mr=[Array.from({length:6},(i,e)=>[-45-e*18,-23,e*5.2]),[[47,-22,0],[47,-5,5.25],[51,-22,10.5],[55,-5.75,15.75]],[[92,-169,-11.6],[52.5,-145,-6.2],[87,-153.86,-.2],[-22.5,-163,5.8]]],Pl=["\u56FE\u4E66\u9986","\u97F3\u4E50\u5385","\u4E66\u57CE"];function Il(){let[i,e,t]=ne;return e<-113&&e>-224&&je(i)<185&&t>=-12&&t<5.55?2:e>-34&&e<38&&je(i)>18&&je(i)<144&&t>=-1&&t<34?i<0?0:1:-1}function wl(i){return Lt(Tl(i===2?(ne[2]+12.2)/6:ne[2]/(i===1?5.25:5.2)),0,mr[i].length-1)}function Za(i){In=i,j("building").value=i,j("levels").innerHTML=mr[i].map((e,t)=>'<button data-floor="'+t+'">'+(i===2?["B1","\u9996\u5C42","\u5939\u5C42","\u5C4B\u9876"][t]:t+1+"F")+"</button>").join("");for(let e of j("levels").children)e.onclick=()=>qa(In,+e.dataset.floor)}function Qh(){let i=Il();!wt&&!Ne&&i>=0&&In!==i&&Za(i),i>=0?Ds[i]=wl(i):ne[1]<-113&&je(ne[2]-5.8)<.1&&(Ds[2]=3);for(let n of j("levels").children)n.classList.toggle("on",i===In&&+n.dataset.floor===wl(In)||In===2&&ne[1]<-113&&je(ne[2]-5.8)<.1&&+n.dataset.floor==3);let e=i===In?"\u5230\u5BA4\u5916":"\u5230\u5BA4\u5185";j("switch").textContent!==e&&(j("switch").textContent=e),Ba("fly",lt&&!Ne),Ba("walk",!lt&&!Ne),Ba("orbit",Ne),j("gesture").hidden=Pt||Ne;let t=lt?"\u53F3\u4E0B \xB7 \u5347\u964D":"\u8D34\u5730\u6563\u6B65";j("gesture").lastElementChild.textContent!==t&&(j("gesture").lastElementChild.textContent=t),j("flight").hidden=Pt,j("rise").hidden=Pt||!lt||Ne,j("joy")&&(j("joy").hidden=Pt||Ne),j("m-elev")&&(j("m-elev").hidden=Pt||!lt||Ne)}function jh(i){nt.position.set(ne[0],ne[1],ot),ei.fromArray(i);let e=ei.clone().sub(nt.position);ii=_n(.01,e.length()),dt=Ln(e.y,e.x),Et=Ln(e.z,It(e.x,e.y))}function hr(i,e,t,n,s){Rl(),wt=!1,lt=!0,Za(i),ne=e.slice(),Fn=ne[2]<-6.25,ot=ne[2]+1.64,jh(t),j("place").textContent=n,j("note").textContent=s,vr(),Yi()}function qa(i,e){if(e=Lt(e,0,mr[i].length-1),Ds[i]=e,Ha[i]=null,i===2){un([29,14,30,15][e]),Ds[2]=e;return}let t=mr[i][e],n=i===0?[t[0]+(e===5?13:-13),-22,t[2]+(e===5?-2:5)]:[[47,-7,6.2],[51,-14,9.4],[55,-8,16],[68,-5,17]][e];hr(i,t,n,Pl[i]+" \xB7 "+(e+1)+" \u5C42","\u5DF2\u5230\u697C\u68AF\u5E73\u53F0\u3002\u53EF\u76F4\u63A5\u98DE\u5165\u697C\u5185\uFF0C\u4E5F\u53EF\u4EE5\u5207\u6362\u5230\u8D34\u5730\u6563\u6B65\u3002")}function Dh(){let i=In;if(Il()===i){Ha[i]=[ne.slice(),nt.position.clone().add(Ja()).toArray(),j("place").textContent,j("note").textContent];let e=Lt(ot,1.65,29);i===2?hr(i,[51,-85,-6.2],[31,-118,0],"\u4E66\u57CE\u897F\u4FA7","\u9762\u5411\u4E66\u57CE\u3002\u70B9\u300C\u5230\u5BA4\u5185\u300D\u56DE\u5230\u539F\u6765\u7684\u4F4D\u7F6E\u3002"):hr(i,[(i?1:-1)*73,-76,e-1.64],[(i?1:-1)*67,-27,e+3],Pl[i]+" \xB7 \u7A97\u5916","\u70B9\u300C\u5230\u5BA4\u5185\u300D\u8FD4\u56DE\u521A\u624D\u7684\u89C6\u89D2\u3002")}else Ha[i]?hr(i,...Ha[i]):qa(i,gn(Ds[i],i===2?2:5))}function Ja(){return vn(en(dt)*en(Et),xt(dt)*en(Et),xt(Et))}function Ps(i){if(Pt&&un(Wa),zn(),Ne){let e=nt.position.clone();ne=[e.x,e.y,e.z-1.64],ot=e.z}if(Ne=i==="orbit",lt=i!=="walk",i==="fly"&&(Fn=ne[2]<-6.25,_r()),!Ne&&ot<48&&(wt=!1),Ne){let e=Ja(),t=vn(ne[0],ne[1],ot),n=wt?null:ef(0,0);ii=wt?t.distanceTo(ei):Lt((n==null?void 0:n.distance)||16,.6,760),ei.copy(t).addScaledVector(e,ii)}else if(!lt){let t=[ne[2],...mr.flat().map(n=>n[2])].map(n=>Ua(ne[0],ne[1],n)).filter(n=>n!=null&&je(n-ne[2])<3.1).sort((n,s)=>je(n-ne[2])-je(s-ne[2]))[0];if(t==null){let n=Fa.map(([,r],a)=>[a,r]).filter(([r,a])=>![0,9,18,22].includes(r)&&je((Ua(...a)??-1e4)-a[2])<.2),s=r=>It(r[0]-ne[0],r[1]-ne[1],(r[2]-ne[2])*.7);un(wt?1:n.sort((r,a)=>s(r[1])-s(a[1]))[0][0]),lt=!1,si("\u5DF2\u843D\u5230\u9644\u8FD1\u7684\u6B65\u884C\u8D77\u70B9")}else ne[2]=t,ot=t+1.64;wt=!1}j("note").textContent=Ne?"\u62D6\u52A8\u73AF\u7ED5\u4E2D\u5FC3\uFF0C\u53CC\u51FB\u91CD\u65B0\u9009\u53D6\u4E2D\u5FC3\uFF0C\u53CC\u6307\u6ED1\u52A8\u7F29\u653E\u3002":lt?"\u62D6\u52A8\u8F6C\u5934\uFF0C\u53CC\u51FB\u98DE\u8FD1\u3002WASD \u79FB\u52A8\uFF0CQ \u964D E \u5347\uFF0C\u21E7 \u52A0\u901F\u3002":"\u8D34\u5730\u884C\u8D70\uFF0C\u9047\u5230\u5899\u58C1\u4F1A\u505C\u4E0B\u3002\u6309 F \u6062\u590D\u81EA\u7531\u7A7F\u884C\u3002",Us(),Yi()}function ef(i,e){nt.updateMatrixWorld();let t=new Aa;return t.setFromCamera({x:i,y:e},nt),t.intersectObjects(gr.filter(n=>n.visible&&!n.userData.glass&&n.userData.id!==3),!1).find(n=>n.distance>.15&&(!Ei||n.point.z<=Bh[Ei]))}function tf(i){if(Pt)return;let e=ef(2*i.clientX/Is-1,1-2*i.clientY/Wi);if(!e)return;zn(),wt=!1;let t=e.point.clone().sub(nt.position).normalize();if(Ne)ei.copy(e.point),ii=Lt(e.distance*.58,1.6,120),dt=Ln(t.y,t.x),Et=Ln(t.z,It(t.x,t.y));else{lt=!0;let n=e.point.clone();je(e.face.normal.z)>.82&&t.z<0?n.z+=1.64:n.addScaledVector(t,-1.7),ne=[n.x,n.y,n.z-1.64],ot=n.z,_r(),dt=Ln(t.y,t.x),Et=Lt(Ln(t.z,It(t.x,t.y)),-.45,.45)}j("place").textContent=Ne?"\u73AF\u7ED5\u89C2\u5BDF":"\u81EA\u7531\u63A2\u7D22",j("note").textContent="\u53CC\u51FB\u53E6\u4E00\u4E2A\u4F4D\u7F6E\u7EE7\u7EED\u63A2\u7D22\uFF0C\u6309 R \u56DE\u5230\u4E0A\u4E2A\u5730\u70B9\u3002",Us(),Yi()}function El(i,e){dt+=i,Et=Lt(Et+e,-1.564,1.564),Ls=performance.now()+2600,Tt=!0}function O2(i,e){let t=vn(xt(dt),-en(dt),0).multiplyScalar(i).addScaledVector(vn(-xt(Et)*en(dt),-xt(Et)*xt(dt),en(Et)),e);Ne?ei.add(t):(ne[0]+=t.x,ne[1]+=t.y,ne[2]+=t.z,_r(),ot=ne[2]+1.64),Tt=!0}function Ll(i,e,t=0){if(!Pt){if((Ne||t&&!lt)&&Ps("fly"),!lt)As(ne,i*en(dt)+e*xt(dt),i*xt(dt)-e*en(dt));else{let n=Ja().multiplyScalar(i);ne[0]+=n.x+e*xt(dt),ne[1]+=n.y-e*en(dt),ne[2]+=n.z+t,_r(),ot=ne[2]+1.64,wt&&ot<48&&(wt=!1,Us(),Yi())}Tt=!0}}function nf(i){let e=(o,u)=>+Ht.has(o)-Ht.has(u);["arrowleft","arrowright","arrowup","arrowdown"].some(o=>Ht.has(o))&&El(e("arrowleft","arrowright")*i*1.55,e("arrowup","arrowdown")*i*1.26);let t=e("w","s"),n=e("d","a"),s=e("e","q"),r=lt?gn(68,6.7+_n(0,ot-34)*.55):3.35,a=(Ht.has("shift")?lt?4:2.2:1)*r*i/_n(1,It(t,n,s));(t||n||s)&&Ll(a*t,a*n,a*s)}function Uh(i){!i.startsWith("arrow")&&(Rt||Ne||!lt&&["q","e"].includes(i))&&Ps(Rt&&!["q","e"].includes(i)?"walk":"fly"),Ht.has(i)||(Ht.add(i),nf(.032))}function Nh(i){Ne?ii=Lt(ii*Math.exp(i*.0025),.35,1050):(Rt&&zn(),Ll(-i*(lt?Lt(.019+_n(0,ot-34)*.0016,.019,.34):.024),0)),Tt=!0}function B2(i){let e=Rt.q[0],t=e[0]-ne[0],n=e[1]-ne[1],s=It(t,n),r=gn(1,i*ur*(ne[1]<-40?4.7:2.65)/_n(.001,s)),a=Ln(n,t)-dt;if(!Ls){dt+=Ln(xt(a),en(a))*gn(1,i*5);let o=ne.slice(),u=gn(1,3.1/_n(.001,s));As(o,t*u,n*u,!1);let l=Ln(o[2]-ne[2],_n(.5,s*u));Et+=(Lt(l,-.38,.31)-.08-Et)*gn(1,i*4)}if(!As(ne,t*r,n*r,!1)){zn(),si("\u524D\u65B9\u6709\u969C\u788D");return}(s<.01||r>=1)&&(Rt.q.shift(),Rt.q.length||(zn(),j("note").textContent="\u5DF2\u7ECF\u8D70\u5230\u7EC8\u70B9\u3002\u53EF\u4EE5\u7EE7\u7EED\u6563\u6B65\uFF0C\u6216\u9009\u53E6\u4E00\u6761\u8DEF\u7EBF\u3002")),Tt=!0}function Oa(i=performance.now()){if(i<Va)return;let e=gn(.13,(i-Va)/1e3);if(Va=i,Pt||document.hidden||(Ls&&i>Ls&&(Ls=0),Rt&&B2(e),R2(e),Ht.size&&nf(e),lt&&!Ne&&_r(),L2(i),!Ne&&je(ne[2]+1.64-ot)>8e-4&&(ot+=(ne[2]+1.64-ot)*gn(1,e*19),Tt=!0),Rs.visible=St===3&&Cl(),Rs.visible&&(Rs.position.copy(nt.position),Rs.position.z+=6-i*.011%8,Tt=!0),!Tt))return;i-Rh>310&&(Ya(),Rh=i);let t=vn(en(dt)*en(Et),xt(dt)*en(Et),xt(Et));if(Ne){nt.position.copy(ei).addScaledVector(t,-ii);let s=nt.position,r=Vh([s.x,s.y,s.z-1.64]);if(s.z<r[2]+1.64){s.z=r[2]+1.64;let a=ei.clone().sub(s);ii=_n(.05,a.length()),Et=Ln(a.z,It(a.x,a.y))}nt.lookAt(ei)}else nt.position.set(ne[0],ne[1],ot),nt.lookAt(t.add(nt.position));if(nt.updateMatrixWorld(),(Ne||wt)&&Xa)for(let[s,r]of zh){let a=r.clone().project(nt);s.hidden=a.z>1||a.z<0||je(a.x)>.91||je(a.y)>.65,s.style.left=(a.x+1)*50+"%",s.style.top=(1-a.y)*50+"%"}if(Qh(),!Ne&&!pr){let s=Il(),r=wt?"\u798F\u7530\u4E2D\u8F74":s===2?ne[2]<-6.55?"\u5317\u533A \xB7 \u7AE5\u4E66\u533A":ne[2]<-2?"\u4E66\u57CE\u4E00\u5C42":je(ne[0])<15&&ne[1]>-128?"24 \u5C0F\u65F6\u4E66\u5427":"\u4E66\u57CE\u5939\u5C42":s>=0?Pl[s]+" \xB7 "+(wl(s)+1)+" \u5C42":ne[1]<-113&&je(ne[2]-5.8)<1?"\u5C4B\u9876\u6B65\u9053":ne[1]<-53&&ne[2]<1?"\u5E7F\u573A":ne[2]>1?"\u7A7A\u4E2D":"\u4E24\u9986\u5E73\u53F0";r=(lt?"\u81EA\u7531\u98DE\u884C":"\u6B65\u884C")+"  /  "+r;let a=Al[ti]+"\u5B63  /  "+(ni?"\u5468\u672B":"\u5DE5\u4F5C\u65E5")+"  /  "+r;j("tag").textContent!==a&&(j("tag").textContent=a)}let n=Kh();if(j("step").hidden=!n,n&&(j("up").hidden=!n[1],j("down").hidden=!n[0]),pn){let{x:s,y:r,z:a}=nt.position;for(let o of gr){let u=o.userData.id;u>=20&&u<=25&&(o.visible=s<35&&r>-118&&a<70&&(je(a-(u-20)*5.2)<12||Bn||r<-24||s>-45)),u>=31&&u<=35&&(o.visible=Bn||s>14&&r>-56&&a<48),(u===48||u===49)&&(o.visible=Bn||r<-60&&a<33&&(u===48||s>24))}}Vt.render(mn,nt),Tt=!1}function z2(){Ph("loc",Fa),Ph("route",Na);for(let[i,e,t,n,s]of[[2,-78,-21,28,"\u6DF1\u5733\u56FE\u4E66\u9986"],[6,79,-25,29,"\u6DF1\u5733\u97F3\u4E50\u5385"],[14,0,-169,7,"\u4E2D\u5FC3\u4E66\u57CE"],[1,0,-41,0,"\u4E24\u9986\u5E73\u53F0"],[12,77,-87,0,"\u8857\u5934\u6F14\u51FA"]]){let r=document.createElement("button");r.textContent=s,r.onclick=()=>un(i),j("pins").append(r),zh.push([r,vn(e,t,n)])}j("clean").onclick=()=>Cs(!0),j("go").onclick=()=>un(+j("loc").value),j("home").onclick=()=>un(0),j("loc").onchange=()=>{un(+j("loc").value),j("loc").blur()},j("play").onclick=()=>Rt?zn():Ih(),j("reverse").onclick=()=>Ih(!0),j("speed").onclick=()=>{ur=ur===1?2:ur===2?4:1,j("speed").textContent=ur+"\xD7"},j("up").onclick=()=>Lh(1),j("down").onclick=()=>Lh(0),j("env").onclick=()=>qi("env"),j("layers").onclick=()=>qi("layers"),j("back").onclick=()=>un(Wa),j("music").onclick=U2,j("help").onclick=()=>{j("guide").showModal(),Ht.clear()},j("close").onclick=()=>j("guide").close(),j("full").onclick=()=>{var i,e;return document.fullscreenElement?document.exitFullscreen():(e=(i=document.documentElement).requestFullscreen)==null?void 0:e.call(i)},document.onfullscreenchange=()=>j("full").textContent=document.fullscreenElement?"\u9000\u51FA":"\u5168\u5C4F";for(let i of["fly","walk","orbit"])j(i).onclick=()=>Ps(i);j("switch").onclick=Dh,j("building").onchange=i=>{qa(+i.target.value,+i.target.value==2?1:0),i.target.blur()},Za(0),j("bar").onclick=()=>un(21),j("talk").onclick=()=>un(25);for(let i of[...j("move").children,...j("rise").children,...(j("m-elev")?j("m-elev").children:[])])i.onpointerdown=e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),i.classList.add("on"),Uh(i.dataset.key)},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>{i.classList.remove("on"),Ht.delete(i.dataset.key)};{let __joyEl=j("joy"),__joyKnob=j("joy-knob");if(__joyEl&&__joyKnob){let __joyUpd=e=>{let r=__joyEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width*.36,dx=e.clientX-cx,dy=e.clientY-cy,d=It(dx,dy);d>rad&&(dx=dx*rad/d,dy=dy*rad/d),__joyKnob.style.transform="translate("+dx.toFixed(1)+"px,"+dy.toFixed(1)+"px)",Mt&&(Mt.u=dx/rad,Mt.v=-dy/rad,Rt&&It(Mt.u,Mt.v)>.12&&zn(),Tt=!0)},__joyEnd=e=>{if(!Mt||e&&Mt.id!==e.pointerId)return;Mt=null,__resetJoy()};__joyEl.onpointerdown=e=>{e.preventDefault(),e.stopPropagation(),Ft&&qi(Ft),Mt||(__joyEl.setPointerCapture(e.pointerId),Mt={x:0,y:0,id:e.pointerId,u:0,v:0},__joyEl.classList.add("on"),__joyUpd(e))},__joyEl.onpointermove=e=>{Mt&&Mt.id===e.pointerId&&(e.preventDefault(),__joyUpd(e))},__joyEl.onpointerup=__joyEl.onpointercancel=__joyEl.onlostpointercapture=__joyEnd}}Ot.oncontextmenu=i=>i.preventDefault(),Ot.ondblclick=i=>{var e;(e=i.sourceCapabilities)!=null&&e.firesTouchEvents||performance.now()-Hh<580||(Xi?Cs(!1):tf(i))},Ot.onpointerdown=T2,Ot.onpointerup=Ot.onlostpointercapture=Ot.onpointercancel=A2,Ot.onpointermove=i=>{if(C2(i)||!jt.has(i.pointerId))return;let[e,t,n,s,r]=jt.get(i.pointerId),a=i.clientX,o=i.clientY;if(It(a-n,o-s)>10&&clearTimeout(fr),jt.size===1)if((i.shiftKey||i.buttons===2)&&(lt||Ne)){let u=(Ne?ii:Lt(ot*.35,5,190))*1.2/Wi;O2((e-a)*u,(o-t)*u)}else i.pointerType==="touch"?El((e-a)*.0055,(t-o)*.0048):El((e-a)*.005,(o-t)*.004);else{let[u,l]=Array.from(jt).find(([c])=>c!==i.pointerId)[1];Nh((It(e-u,t-l)-It(a-u,o-l))*2.5),Ne&&O2((e-a)*ii*.6/Wi,(o-t)*ii*.6/Wi)}jt.set(i.pointerId,[a,o,n,s,r])},Ot.addEventListener("wheel",i=>{i.preventDefault();let e=i.ctrlKey?5:i.deltaMode?24:1;je(i.deltaX)>je(i.deltaY)&&!i.ctrlKey?El(-i.deltaX*.003*e,0):Nh(Lt(i.deltaY*e,-120,120))},{passive:!1}),window.onkeydown=i=>{var t,n;if(j("guide").open||i.metaKey||i.ctrlKey||i.altKey)return;let e=i.key.toLowerCase();if(((t=i.target)==null?void 0:t.tagName)!=="INPUT"&&!(((n=i.target)==null?void 0:n.tagName)==="SELECT"&&e.startsWith("arrow"))){if(e==="h"&&!i.repeat&&Cs(!Xi),e==="escape"&&Xi){Cs(!1);return}if(e==="r"&&un(Wa),e==="b"&&!i.repeat&&!Pt){let s=Ne?nt.position.clone():vn(ne[0],ne[1],ot);yl=[In,[s.x,s.y,s.z-1.64],s.clone().add(Ja()).toArray(),j("place").textContent,"\u5DF2\u56DE\u5230\u6536\u85CF\u7684\u4F4D\u7F6E\u3002\u6309 B \u53EF\u91CD\u65B0\u6807\u8BB0\u3002"],si("\u5DF2\u8BB0\u4F4F\u8FD9\u4E2A\u89C6\u89D2\uFF0C\u6309 V \u56DE\u6765")}e==="v"&&!i.repeat&&(yl?hr(...yl):si("\u5148\u6309 B \u8BB0\u4F4F\u4E00\u4E2A\u4F4D\u7F6E")),e==="escape"&&(zn(),Ft&&qi(Ft)),e==="f"&&Ps("fly"),e==="g"&&Ps("walk"),e==="o"&&Ps("orbit"),e==="i"&&!i.repeat&&Dh(),(e==="["||e==="]"||e==="pageup"||e==="pagedown")&&(i.preventDefault(),qa(In,Ds[In]+(e==="]"||e==="pageup"?1:-1))),e==="shift"&&Ht.add(e),["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright"].includes(e)&&(i.preventDefault(),i.repeat||Uh(e))}},window.onkeyup=i=>Ht.delete(i.key.toLowerCase()),window.onblur=()=>{Ht.clear(),jt.clear(),Mt=Gt=null,__resetJoy(),j("m-elev")&&[...j("m-elev").children].forEach(c=>c.classList.remove("on")),clearTimeout(fr)},document.addEventListener("visibilitychange",()=>{document.hidden?window.onblur():cr()}),window.addEventListener("resize",cr),new ResizeObserver(cr).observe(Ot)}window.addEventListener("error",i=>si(i.message));var Oh;try{let e=function(){Oa(),requestAnimationFrame(e)};D2(),N2(),z2(),cr();let i={"#book":14,"#talk":25,"#court":28,"#kids":29,"#roof":15,"#wind":15,"#night":22}[(Oh=globalThis.location)==null?void 0:Oh.hash];i===15&&globalThis.location.hash==="#wind"&&(St=4),i===22&&(Bt=3,St=3),un(i??0),Oa(),j("wait").remove(),Vt.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),si("\u4E09\u7EF4\u753B\u9762\u6062\u590D\u4E2D")}),Vt.domElement.addEventListener("webglcontextrestored",()=>{vr(),cr()}),requestAnimationFrame(e),setInterval(()=>{performance.now()-Va>96&&(Tt||Rt||Ht.size||St>=3||Mt||Gt)&&Oa()},60),document.addEventListener("click",()=>{Tt&&Oa()})}catch(i){console.error(i),j("wait").innerHTML="<h2>\u4E09\u7EF4\u573A\u666F\u672A\u80FD\u542F\u52A8</h2><p>\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002\u5FAE\u4FE1\u4E2D\u53EF\u70B9\u53F3\u4E0A\u89D2\uFF0C\u9009\u62E9\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u3002</p><p></p>",j("wait").lastChild.textContent=i.message}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/*The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/