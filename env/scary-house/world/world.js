import {THREE,R,V,lam,box} from '../lib.js';
import {buildExterior} from './ext.js';import {makePortals} from './portals.js';import {buildHall} from './hall.js';import {buildSalon,buildKitchen,RW,RD,DZ,DW} from './rooms.js';import {buildDoor} from './door.js';
export const HY=1.32,HZ=-4.8; // interior origin inside the house
export function buildWorld(){
 const scene=new THREE.Scene();
 const outG=new THREE.Group(),inG=new THREE.Group();scene.add(outG,inG);inG.position.set(0,HY,HZ);
 const ext=buildExterior(outG),hall=buildHall(inG);
 // ground-floor rooms on both sides of the hall (each is only shown while the camera is in it)
 const RZ=-.6,rooms={salon:{x:-2.97-RW/2,side:1},cuisine:{x:2.97+RW/2,side:-1}};
 for(const n in rooms){const r=rooms[n];r.g=new THREE.Group();r.g.position.set(r.x,HY,RZ);scene.add(r.g);Object.assign(r,(n==='salon'?buildSalon:buildKitchen)(r.g));}
 const zoneOf=(p)=>{if(p.y>HY-.2&&p.y<HY+3)for(const n in rooms){const r=rooms[n];if(Math.abs(p.x-r.x)<RW/2+.03&&Math.abs(p.z-RZ)<RD/2)return n;}return inside(p)?'in':'out';};
 // locked door: upper landing, left wall, facing +x
 const dg=new THREE.Group();dg.position.set(-2.68,hall.top,-5.75);dg.rotation.y=Math.PI/2;dg.scale.setScalar(.82);inG.add(dg);buildDoor(dg);
 // what you see through the open front door from each side
 {const a=new THREE.Mesh(new THREE.PlaneGeometry(2.4,3.2),new THREE.MeshBasicMaterial({color:0x1c0f06,fog:false}));a.position.set(0,2.8,3.55);outG.add(a);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(1.9,2.85),new THREE.MeshBasicMaterial());b.userData.portal={dir:'front'};b.position.set(0,1.43,8.79);b.rotation.y=Math.PI;inG.add(b);}
 const inside=(p)=>Math.abs(p.x)<2.95&&p.z<3.9&&p.z>-12.1&&p.y>HY-.2&&p.y<8.45;
 const LOOK={out:{fog:new THREE.FogExp2(0x1d4258,.0135),bg:new THREE.Color(0x0b2231),exp:1.18,css:'none'},in:{fog:new THREE.FogExp2(0x0c0906,.026),bg:new THREE.Color(0x070504),exp:1.0,css:'saturate(.8)'},salon:{fog:new THREE.FogExp2(0x0a1012,.018),bg:new THREE.Color(0x04070a),exp:1.18,css:'saturate(.9)'},cuisine:{fog:new THREE.FogExp2(0x0e0b06,.022),bg:new THREE.Color(0x070503),exp:.98,css:'saturate(.85)'}};
 let zone=null,mainDirty=true,outDirty=true;
 const portals=makePortals(scene,[['in',inG],...Object.entries(rooms).map(([n,r])=>[n,r.g])]);
 const house=outG.children.find(o=>o.isGroup&&o.children.length>100);
 const houseBox=new THREE.Box3(),houseParts=house.children.map(o=>{outG.updateMatrixWorld(true);return {o,z:houseBox.setFromObject(o).getCenter(new THREE.Vector3()).z};});
 function applyLook(n){const L=LOOK[n];scene.fog=L.fog;scene.background=L.bg;R.toneMappingExposure=L.exp;outG.visible=n==='out';inG.visible=n==='in';for(const k in rooms)rooms[k].g.visible=n===k;}
 const porchLights=outG.children.filter(o=>o.isPointLight);
 const shadowsChanged=()=>{mainDirty=true;outDirty=true;};
 function render(cam){
  if(zone!=='out'){const seen=portals.visible(zone,cam);
   if(seen.length){applyLook('out');
    seen.forEach((q,i)=>{const rt=portals.target(i),v=portals.vcam;v.copy(cam);v.position.add(q.offset);v.updateMatrixWorld(true);
     // only the parts of the house that really stand outside that wall (porch, back steps)
     for(const h of houseParts)h.o.visible=q.dir==='front'?h.z>4.3:h.z<-12.3;
     R.clippingPlanes=[q.dir==='front'?new THREE.Plane(new THREE.Vector3(0,0,1),-4.12):new THREE.Plane(new THREE.Vector3(0,0,-1),-12.08)];
     for(const l of porchLights){l.userData.full??=l.intensity;l.intensity=l.userData.full*.22;}
     if(outDirty){R.shadowMap.needsUpdate=true;outDirty=false;}
     R.setRenderTarget(rt);R.render(scene,v);q.mat.uniforms.map.value=rt.texture;q.mat.uniforms.res.value.set(rt.width,rt.height);q.mat.uniforms.gain.value=1.12*LOOK.out.exp/LOOK[zone].exp;});
    R.setRenderTarget(null);R.clippingPlanes=[];for(const l of porchLights)l.intensity=l.userData.full;for(const h of houseParts)h.o.visible=true;applyLook(zone);}}
  if(mainDirty){R.shadowMap.needsUpdate=true;mainDirty=false;}
  R.render(scene,cam);return R.domElement;}

 function setZone(z){if(z===zone)return false;zone=z;applyLook(z);R.domElement.style.filter=LOOK[z].css;shadowsChanged();return true;}
 // floor height at (x,z) near the current height y; null = not walkable
 function floorAt(x,z,y){const c=[];
  const lx=x,lz=z-HZ;
  // interior
  if(z<3.95&&z>-11.8&&Math.abs(x)<2.52){const {top,zt,z0,run,N,rise,cx,sw}=hall,half=sw/2,d=Math.abs(lx-cx);
   if(lz<=zt){if(lx<.8)c.push(HY+top);if(lz<zt-.3)c.push(HY);}
   else if(lz<=z0){if(d<half-.16)c.push(HY+Math.min(N,Math.floor((z0-lz)/run)+1)*rise);else if(d>half+.3)c.push(HY);}
   else if(!(lz<z0+.45&&Math.abs(d-half-.1)<.28))c.push(HY);}
  // ground-floor doorways and rooms
  if(Math.abs(z-(RZ+DZ))<DW/2-.2&&Math.abs(x)>2.3&&Math.abs(x)<3.4)c.push(HY);
  for(const n in rooms){const r=rooms[n],ax=x-r.x,az=z-RZ;if(Math.abs(ax)<RW/2-.24&&Math.abs(az)<RD/2-.24&&!r.blocks.some(([a,b,cc,d])=>ax>a-.2&&ax<b+.2&&az>cc-.2&&az<d+.2))c.push(HY);}
  // front doorway
  if(Math.abs(x)<.78&&z>=3.7&&z<=4.3)c.push(HY);
  // porch decks and entry stairs
  if(z>4.15&&z<6.45&&Math.abs(x)<7.2)c.push(HY);
  if(x>-7.35&&x<-6.15&&z>-6.7&&z<=4.4)c.push(HY);
  if(z>=6.45&&z<9.3&&Math.abs(x)<1.02)c.push(Math.max(ext.gy(x,9.3),HY-Math.max(0,Math.floor((z-6.55)/.4)+1)*.19));
  // ground outside
  const underHouse=(Math.abs(x)<6.45&&z<4.2&&z>-12.45)||(x>6&&x<8.7&&z>-4.6&&z<1.45)||(Math.abs(x)<7.75&&z>=4.1&&z<6.85)||(x>-7.8&&x<-6&&z>-7.1&&z<4.2)||(Math.abs(x)<1.45&&z>=6.4&&z<9.15)||(Math.abs(x)<1.15&&z<-12&&z>-15.2);
  if(!underHouse&&Math.hypot(x,z+4)<34&&!ext.trunks.some(([a,b,r])=>(x-a)**2+(z-b)**2<(r+.28)**2))c.push(ext.gy(x,z));
  let best=null;for(const h of c)if(Math.abs(h-y)<.42&&(best===null||Math.abs(h-y)<Math.abs(best-y)))best=h;return best;}
 function openDoors(p){const near=Math.hypot(p.x,p.z-4)<2.6&&Math.abs(p.y-HY)<.5;let moved=false;for(const {h,k} of ext.doors){const t=near?k*1.75:0,d=t-h.rotation.y;if(Math.abs(d)>.002){h.rotation.y+=d*.12;moved=true;}}return moved;}
 return {render,portals,shadowsChanged,zone:()=>zone,scene,outG,inG,hall,ext,rooms,RZ,inside,zoneOf,setZone,floorAt,openDoors};}
