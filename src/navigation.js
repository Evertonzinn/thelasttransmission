// Coordinates in metres. Separate walkable decks prevent falling through the cabin.
export const levels={ground:{eye:1.7,minX:-53,maxX:53,minZ:-53,maxZ:53},cabin:{eye:33.7,minX:-6.8,maxX:6.8,minZ:-23.8,maxZ:-10.2}};
export function arrival(level){return level==='cabin'?[0,33.7,-13.2]:[0,1.7,-17];}
export function canMove(level,x,z,solids){const f=levels[level];if(!f||x<=f.minX||x>=f.maxX||z<=f.minZ||z>=f.maxZ)return false;return !solids.some(b=>f.eye>b.y-b.h/2+.05&&f.eye-1.5<b.y+b.h/2&&Math.abs(x-b.x)<b.w/2+.35&&Math.abs(z-b.z)<b.d/2+.35);}
export function findTarget(targets,level,origin,direction){let best=null,distance=3.4;for(const t of targets){if(t.floor!==level)continue;const p=t.o.position,x=p.x-origin.x,y=p.y-origin.y,z=p.z-origin.z,d=Math.hypot(x,y,z),dot=x*direction.x+y*direction.y+z*direction.z;if(dot<=0||d>=distance||Math.sqrt(Math.max(0,d*d-dot*dot))>.75)continue;best=t;distance=d;}return best;}
