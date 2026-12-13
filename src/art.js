import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const loader=new GLTFLoader(),cache=new Map();
const textureCache=new Map();
function surface(kind){
 if(textureCache.has(kind))return textureCache.get(kind);
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d'),img=ctx.createImageData(512,512);let seed=7342;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){const i=(y*512+x)*4,n=random(),cloud=Math.sin(x*.029+Math.cos(y*.023)*2)*Math.sin(y*.031)*12;let v=kind==='asphalt'?100+n*70+cloud:kind==='metal'?165+n*24+Math.sin(y*1.5)*8:kind==='tile'?195+n*25:156+n*40+cloud*2;img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=255;}
 ctx.putImageData(img,0,0);
 if(kind==='tile'){ctx.strokeStyle='#858585';ctx.lineWidth=3;for(let a=0;a<512;a+=128){ctx.beginPath();ctx.moveTo(a,0);ctx.lineTo(a,512);ctx.moveTo(0,a);ctx.lineTo(512,a);ctx.stroke();}}
 if(kind==='asphalt'||kind==='concrete'){for(let j=0;j<38;j++){let x=random()*512,y=random()*512;ctx.strokeStyle='rgba(35,30,28,'+(0.07+random()*.14)+')';ctx.lineWidth=1+random()*2;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<4;k++){x+=(random()-.5)*40;y+=random()*22;ctx.lineTo(x,y);}ctx.stroke();}}
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;textureCache.set(kind,tex);return tex;
}
export function textured(color,kind='concrete',repeatX=1,repeatY=1){const source=surface(kind),map=source.clone();map.repeat.set(repeatX,repeatY);map.needsUpdate=true;const bump=source.clone();bump.colorSpace=T.NoColorSpace;bump.repeat.copy(map.repeat);bump.needsUpdate=true;return new T.MeshStandardMaterial({color,map,bumpMap:bump,bumpScale:kind==='asphalt'?.035:.018,roughness:kind==='metal'?.48:kind==='tile'?.62:.88,metalness:kind==='metal'?.48:0});}
export function setupAtmosphere(scene,renderer){
 const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);const target=pmrem.fromScene(room,.04);scene.environment=target.texture;scene.environmentIntensity=.65;room.dispose();pmrem.dispose();
 const sky=new T.Mesh(new T.SphereGeometry(185,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},vertexShader:'varying vec3 vDir; void main(){vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'varying vec3 vDir; void main(){vec3 d=normalize(vDir); float h=max(d.y,0.0); vec3 col=mix(vec3(.45,.51,.54),vec3(.12,.22,.33),pow(h,.55)); float bands=sin(d.x*23.0+sin(d.z*11.0)*2.0)*sin(d.z*18.0+d.y*8.0); col+=vec3(.075)*smoothstep(.1,.7,bands)*smoothstep(0.0,.13,h); float sun=pow(max(dot(d,normalize(vec3(-.6,.24,.32))),0.0),30.0);col+=vec3(.45,.25,.12)*sun;gl_FragColor=vec4(col,1.0);}' }));scene.add(sky);
}
export function model(name,parent,{position=[0,0,0],rotation=0,scale=1,fallback=[]}={}){
 const holder=new T.Group();holder.position.set(...position);holder.rotation.y=rotation;holder.scale.setScalar(scale);parent.add(holder);
 if(!cache.has(name))cache.set(name,loader.loadAsync(import.meta.env.BASE_URL+'assets/models/'+name+'.gltf'));
 cache.get(name).then(gltf=>{const instance=gltf.scene.clone(true);instance.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});holder.add(instance);for(const obj of fallback)obj.visible=false;}).catch(e=>console.warn('Asset '+name+' indisponível; geometria de segurança mantida.',e));
 return holder;
}
export function capsuleHull(scene,x,y,z,w,h,d,material){const g=new T.CylinderGeometry(w/2,w*.43,h,16,1);const m=new T.Mesh(g,material);m.scale.z=d/w;m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}

// Chamfered facade with broad flat faces matching the original navigation footprint.
export function chamferedBuilding(scene,x,y,z,w,h,d,material){const a=w/2,b=d/2,c=Math.min(w,d)*.095;const s=new T.Shape();s.moveTo(-a+c,-b);s.lineTo(a-c,-b);s.lineTo(a,-b+c);s.lineTo(a,b-c);s.lineTo(a-c,b);s.lineTo(-a+c,b);s.lineTo(-a,b-c);s.lineTo(-a,-b+c);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,-h/2,0);const m=new T.Mesh(g,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}
