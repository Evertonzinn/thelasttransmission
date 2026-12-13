import * as T from 'three';
import {textured,model} from './art.js';
export function buildHospital({scene,box,target,solids}){
const wall=textured(0xd2d7d2,'concrete',4,1),trim=0x30464f,white=0xb9c5c6,dark=0x27353c,red=0xa64443,lit=new T.MeshBasicMaterial({color:0x80d6df});
function label(text,x,y,z,w=4,rotation=0){const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192;const c=canvas.getContext('2d');c.fillStyle='#182f39';c.fillRect(0,0,1024,192);c.font='bold 66px monospace';c.fillStyle='#d7f3f5';c.textAlign='center';c.textBaseline='middle';c.fillText(text,512,96,980);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,w*.19),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=rotation;scene.add(m);return m;}
const w=(x,z,sx,sz)=>box(x,1.8,z,sx,3.6,sz,wall,true);
box(40,.06,14,22,.12,20,textured(0xb4c2c3,'tile',8,8));box(40,3.75,14,22.6,.3,20.6,trim);
w(40,4,22,.35);w(51,14,.35,20);w(40,24,22,.35);
w(29,10,.35,12);w(29,22,.35,4); // west ambulance opening z16..20
box(29,3.1,18,.35,1,4,trim);
label('HOSPITAL',40,4.25,24.3,10);label('RECEPÇÃO PRINCIPAL',40,2.7,24.25,7);
box(40,1.25,24.22,4,2.5,.12,dark);
label('AMBULÂNCIAS ←',34,2.3,24.26,4);label('AMBULÂNCIAS',28.76,2.8,18,4,Math.PI/2);
target('main-door',40,1.7,24.55,'Portas automáticas','ground');
target('sign',34,1.7,24.55,'Sinalização de acessos','ground');
box(31,.06,26,5,.12,3,0x354953);
for(let z=6;z<24;z+=2)box(40,.13,z,.12,.025,1.4,lit);
// transverse wall, with blocked center doorway.
w(33.6,12,9.2,.35);w(46.4,12,9.2,.35);
const door=box(40,1.8,12,3.6,3.6,.35,dark,true),collision=solids[solids.length-1];
const doorLine=box(40,1.8,12.22,.07,3,.05,red);
label('EMERGÊNCIA',40,3.25,12.25,3.4);
target('blocked',42.4,1.55,12.35,'Painel de acesso','ground');
// alcoves separated from center corridor with actual openings.
w(37.5,14.4,.3,4.8);w(37.5,23.1,.3,1.8);
w(42.5,15,.3,6);w(42.5,22,.3,4);
w(33.2,19.6,8.2,.3);
label('CENTRAL C01 / MANUTENÇÃO',33,2.7,19.4,6);label('C01 ←',37.35,2.65,22.8,2.6,Math.PI/2);
label('ATENDIMENTO',33,2.9,16.9,4);
label('INTERNAÇÃO / CONSULTÓRIOS',47,2.8,20,6);
label('PLANTA DO HOSPITAL',42.31,2.35,21.2,3.6,Math.PI/2);
target('floorplan',42.2,1.6,21.2,'Planta do hospital','ground');
box(32, .55,21.5,2,1.1,1.2,trim,true);label('C01',32,1.85,21.9,2);
target('central',32,1.55,20.75,'Terminal Central C01','ground');
// Empty bed, monitor and abandoned belongings.
const bedBase=box(34,.35,14.9,1.6,.7,2.5,trim,true),bedTop=box(34,.81,14.9,1.48,.22,2.35,white),pillow=box(34,.99,14.15,1.2,.14,.6,0xdbe3e3);model('hospital-bed',scene,{position:[34,0,14.9],fallback:[bedBase,bedTop,pillow]});
target('bed',34,1.1,16.15,'Examinar cama vazia','ground');
const stand=box(35.9,.85,15.2,.55,1.7,.55,trim,true),screen=box(35.9,1.72,15.2,.72,.48,.2,dark),wave=box(35.9,1.72,15.32,.55,.06,.02,lit);model('patient-monitor',scene,{position:[35.9,0,15.2],fallback:[stand,screen,wave]});
target('monitor',35.9,1.65,15.55,'Silenciar monitor','ground');
box(47,.55,22,2,1.1,1,trim,true);target('photo',47,1.3,21.4,'Fotografia e bolsa abandonadas','ground');
box(47,1.17,22,.4,.15,.55,0x684f41);
for(const x of [44,48]){box(x,.45,15.5,1.5,.9,2.5,trim,true);box(x,.99,15.5,1.4,.18,2.4,white);}
box(40,.65,6.7,5,1.3,1.2,trim,true);label('POSTO DE ENFERMAGEM',40,2.6,6.25,5);
target('tablet',40,1.48,7.45,'Tablet offline • bateria crítica','ground');
for(const [x,z] of [[34,8],[46,8]]){const a=box(x,.35,z,1.5,.7,2.2,trim,true),b=box(x,.78,z,1.4,.16,2.1,white);model('hospital-bed',scene,{position:[x,0,z],fallback:[a,b]});}
for(const x of [30,50])for(let z=6;z<24;z+=2.2)box(x,.18,z,.13,.3,1.8,0x60787d);
for(const [x,z] of [[40,21],[34,16],[47,16],[40,9]]){box(x,3.49,z,2.4,.08,.22,lit);const light=new T.PointLight(0xb6e9f0,18,9);light.position.set(x,3.2,z);scene.add(light);}
return {contains:p=>p.x>29.3&&p.x<50.7&&p.z>4.3&&p.z<23.7,openDoor(){door.visible=false;doorLine.visible=false;const i=solids.indexOf(collision);if(i>=0)solids.splice(i,1);}};
}
