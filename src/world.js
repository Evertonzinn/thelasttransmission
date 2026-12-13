import * as T from 'three';
import {textured,model,capsuleHull,chamferedBuilding} from './art.js';

export function buildWorld({scene,box,target}){
  const steel=0x74838d,dark=0x26343f,concrete=0x52616b;
  const glow=(color,power=1.5)=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:power,roughness:.5});
  const cyan=glow(0x43d9ee),amber=glow(0xffb65b),red=glow(0xff3d32),dead=0x17252e;
  const glass=new T.MeshStandardMaterial({color:0xa9c8da,transparent:true,opacity:.25,roughness:.12,metalness:.35,envMapIntensity:.9,depthWrite:false,side:T.DoubleSide});
  function sign(text,x,y,z,w,h,rotation=0,color='#8fe9f6'){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;const c=canvas.getContext('2d');c.fillStyle='#142630';c.fillRect(0,0,1024,256);c.strokeStyle=color;c.lineWidth=7;c.strokeRect(8,8,1008,240);c.fillStyle=color;c.font='bold 62px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(text,512,128,950);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));mesh.position.set(x,y,z);mesh.rotation.y=rotation;scene.add(mesh);return mesh;
  }
  let seed=391;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const asphalt=textured(0x777b7b,'asphalt',3,28),crossRoad=textured(0x777b7b,'asphalt',28,3),paving=textured(0x9a9a91,'concrete',20,20);box(0,-.35,0,112,.7,112,paving);box(0,.01,0,11,.03,110,asphalt);box(0,.02,17,110,.035,9,crossRoad);
  for(let z=-51;z<53;z+=5){box(-.12,.04,z,.09,.035,2,0x8196a0);box(.12,.04,z,.09,.035,2,0x8196a0);}
  for(const x of [-5.4,5.4]){for(let z=-51;z<53;z+=4)box(x,.045,z,.07,.04,1.8,z%3===0?dead:cyan);box(x*1.2,.1,0,1.8,.2,108,textured(0x929b9e,'tile',1,24));}
  // Repetitive facade details use instancing to avoid hundreds of draw calls.
  const accents=new Map(),dummy=new T.Object3D();
  function detail(x,y,z,w,h,d,material){if(!accents.has(material))accents.set(material,[]);accents.get(material).push([x,y,z,w,h,d]);}
  for(const side of [-1,1])for(const z of [-43,-26,-6,29,46]){
    const x=side*(17+rnd()*4),h=19+rnd()*21,w=10+rnd()*4,d=9+rnd()*4;
    const body=box(x,h/2,z,w,h,d,textured(side===1?0x8999a3:0xa4aaac,'concrete',3,8),true);if(z===-26||z===46){body.visible=false;chamferedBuilding(scene,x,h/2,z,w,h,d,textured(0x81929b,'metal',1,1));}
    box(x,h*.92,z,w+.5,.65,d+.5,dark);box(x,h+.45,z,w*.72,.9,d*.65,steel);
    for(const k of [-1,1]){
      detail(x+k*(w/2+.12),h/2,z,.22,h,.35,steel);
      for(let y=2.8;y<h-1;y+=2.7){
        detail(x+k*(w/2+.05),y,z,.14,1.63,d*.82,dead);for(let j=-2;j<=2;j++)detail(x+k*(w/2+.15),y,z+j*d/6,.16,1.67,.07,steel);
        for(let j=-2;j<=2;j++)if(rnd()>.64)detail(x+k*(w/2+.12),y,z+j*d/6,.09,1.1,d/8,rnd()>.92?amber:cyan);
        detail(x,y,z+k*(d/2+.06),w*.82,1.55,.1,dead);for(let j=-2;j<=2;j++){detail(x+j*w/6,y,z+k*(d/2+.13),.08,1.6,.13,steel);if(rnd()>.86)detail(x+j*w/6+.3,y,z+k*(d/2+.14),w/10,1.15,.08,amber);}
      }
    }
    detail(x-side*(w/2+.18),h*.6,z,.12,h*.7,.16,cyan);
    for(const k of [-1,1]){detail(x+k*(w/2+.23),h*.5,z,.42,h*.9,.3,steel);detail(x,h*.5,z+k*(d/2+.25),.35,h*.9,.4,steel);}if(z===-6)sign(side<0?'MALHA URBANA / IA':'CENTRAL AUTÔNOMA',x-side*(w/2+.24),4.2,z,7,1.5,side<0?Math.PI/2:-Math.PI/2);
  }
  // Skyline beyond the playable sector, with no collision required.
  for(let i=0;i<14;i++){const x=-75+i*12,h=22+rnd()*38;box(x,h/2,-70-rnd()*12,8,h,10,0x344958);detail(x,h-1,-65,3,.18,.2,cyan);}
  for(let i=0;i<15;i++){const z=-49+i*7,x=i%2?7.6:-7.6;if(z<-9&&z>-25)continue;const post=box(x,2,z,.25,4,.25,steel,true),head=box(x,4.1,z,1.3,.24,.7,dark);model('smart-lamp',scene,{position:[x,0,z],rotation:i%2?Math.PI:0,fallback:[post,head]});}
  // Inactive autonomous vehicles, drone shells and scattered damage.
  for(const [x,z,r] of [[-4,24,.2],[5,4,-.3],[-9,-31,.45],[9,38,.6]]){
    const vehicle=box(x,.65,z,2.1,1.3,4,dark,true);vehicle.rotation.y=r;const top=box(x,1.46,z,1.65,.48,2.1,0x405a69);top.rotation.y=r;const tail=box(x,.8,z+2,.9,.14,.12,amber);model('autonomous-vehicle',scene,{position:[x,0,z],rotation:r,fallback:[vehicle,top,tail]});
  }
  for(let i=0;i<35;i++){const x=(rnd()-.5)*88,z=(rnd()-.5)*96;if(Math.abs(x)<7||Math.abs(z-17)<5||Math.abs(x)<10&&z<-8&&z>-26)continue;const o=box(x,.18,z,.3+rnd()*.8,.3,.4+rnd(),0x75818a);o.rotation.y=rnd()*6;}
  for(const [x,z] of [[-9,9],[9,-32]]){box(x,.35,z,1.2,.5,1,dark);for(const d of [-1,1]){box(x+d*.8,.35,z,1,.16,.16,steel);const rotor=new T.Mesh(new T.TorusGeometry(.35,.04,6,16),new T.MeshStandardMaterial({color:steel}));rotor.rotation.x=Math.PI/2;rotor.position.set(x+d*1.1,.35,z);scene.add(rotor);}}
  // Air traffic control tower: accessible ground lobby, tall shaft, glazed cabin.
  box(0,.12,-17,16,.24,16,0x5e6b73);
  box(-4.8,2.25,-17,.4,4.5,10,steel,true);box(4.8,2.25,-17,.4,4.5,10,steel,true);box(0,2.25,-22,9.6,4.5,.4,steel,true);
  box(-3.35,2.25,-12,2.9,4.5,.4,concrete,true);box(3.35,2.25,-12,2.9,4.5,.4,concrete,true);box(0,4.1,-12,3.8,.8,.45,dark);
  sign('CONTROLE AÉREO / 07',0,4.95,-11.6,9,1.5);box(0,3.65,-11.65,3.6,.12,.15,cyan);
  const shaft=box(0,18,-17,8.4,27,8.4,steel);shaft.visible=false;capsuleHull(scene,0,18,-17,8.4,27,8.4,textured(0xb2bbc0,'concrete',4,12)); // starts at 4.5m, above lobby
  for(const x of [-4.35,4.35]){box(x,18,-17,.35,27,8.8,dark);box(x,18,-12.72,.18,26,.18,cyan);}
  for(let y=7;y<30;y+=5){box(0,y,-12.7,8.7,.38,.35,dark);box(0,y,-21.3,8.7,.38,.35,dark);}
  // Flared crown and maintenance deck.
  const flare=new T.Mesh(new T.CylinderGeometry(8.1,4.8,3.6,4,1),new T.MeshStandardMaterial({color:dark,metalness:.35,roughness:.65}));flare.rotation.y=Math.PI/4;flare.position.set(0,30,-17);scene.add(flare);
  box(0,31.8,-17,15.5,.4,15.5,dark);box(0,32,-17,14.5,.15,14.5,0x576977);
  // Solid waist walls and full panorama. Glass panes do not cast opaque shadows.
  for(const side of [-1,1]){
    box(side*7.1,32.65,-17,.25,1.15,14.4,steel,true);box(0,32.65,-17+side*7.1,14.4,1.15,.25,steel,true);
    const paneX=box(side*7.1,34.7,-17,.12,3,14.4,glass,true),paneZ=box(0,34.7,-17+side*7.1,14.4,3,.12,glass,true);paneX.castShadow=false;paneZ.castShadow=false;
    for(let i=-6;i<=6;i+=3){box(side*7.15,34.7,-17+i,.22,3.2,.22,dark);box(i,34.7,-17+side*7.15,.22,3.2,.22,dark);}
    box(side*7.25,36.3,-17,.2,.13,14.5,cyan);box(0,36.3,-17+side*7.25,14.5,.13,.2,cyan);
  }
  box(0,36.65,-17,16,.6,16,dark);box(0,37.1,-17,12,.4,12,steel);
  box(0,40,-17,.3,5.6,.3,steel);box(0,43,-17,.45,.45,.45,red);
  const beacon=new T.PointLight(0xff322e,35,15);beacon.position.set(0,43,-17);scene.add(beacon);
  const dish=new T.Mesh(new T.CylinderGeometry(1.5,.3,.45,20),new T.MeshStandardMaterial({color:steel}));dish.position.set(3,38,-19);dish.rotation.z=.65;scene.add(dish);
  // Service lift call panels on both floors; accessible from the central aisle.
  for(const y of [0,32]){box(0,y+1.4,-21.5,2.8,2.8,.35,dark,true);box(-.04,y+1.4,-21.28,.045,2.6,.04,cyan);sign(y===0?'ELEVADOR / 32m':'ELEVADOR / TÉRREO',0,y+2.95,-21.23,3.3,.6);}
  target('elevator-up',0,1.65,-21.05,'Elevador • cabine +32 m','ground');
  target('elevator-down',0,33.65,-21.05,'Elevador • térreo','cabin');
  sign('NÓ 07 • REDE AUTÔNOMA',0,3.5,-21.2,7,.75);
  const lobbyLight=new T.PointLight(0x8ddaff,35,12);lobbyLight.position.set(0,3.6,-16);scene.add(lobbyLight);
  // Upper control consoles. Clear center path to the elevator.
  for(const side of [-1,1]){box(side*4.3,32.6,-19.2,2.8,1.2,1.3,dark,true);box(side*4.3,33.3,-19.65,2.7,.23,.35,steel);sign(side<0?'92.3 MHz / EMERGÊNCIA':'REGISTROS URBANOS',side*4.3,33.7,-19.79,2.5,.65);box(side*4.3,33.23,-18.8,2.4,.07,.14,side<0?cyan:amber);}
  target('radio',-4.3,33.5,-18.5,'Console de comunicação','cabin');
  target('clue',4.3,33.5,-18.5,'Registros urbanos','cabin');
  for(const side of [-1,1]){box(side*5.5,32.6,-12.5,1.6,1.2,1.7,dark,true);sign('OFFLINE',side*5.5,33.5,-12.5,1.4,.5);}
  sign('METEOROLOGIA',5.5,34,-12.5,1.4,.5);target('weather',5.5,33.55,-13.5,'Documentos meteorológicos','cabin');
  for(const x of [-6.3,6.3])for(let z=-22;z<-11;z+=2.3)box(x,32.18,z,.08,.03,1.6,cyan);for(const side of [-1,1]){for(let i=0;i<7;i++)box(side*4.3-1.1+i*.34,33.24,-18.95,.19,.065,.18,i===3?amber:0x596d77);}
  const topLight=new T.PointLight(0xb7e4ff,55,18);topLight.position.set(0,35.8,-17);scene.add(topLight);
  for(const [material,items] of accents){const m=typeof material==='number'?new T.MeshStandardMaterial({color:material}):material;const batch=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,items.length);items.forEach(([x,y,z,w,h,d],i)=>{dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix);});batch.instanceMatrix.needsUpdate=true;scene.add(batch);}
  return {update(time){beacon.intensity=8+32*Math.pow(Math.max(0,Math.sin(time*2.6)),5);}};
}
