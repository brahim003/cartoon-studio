import {THREE,R,V,lam} from '../lib.js';import {buildWorld,HY} from './world.js';
const w=buildWorld(),{scene}=w;
R.shadowMap.autoUpdate=false;
const el=R.domElement;document.getElementById('view').appendChild(el);
const cam=new THREE.PerspectiveCamera(55,1,.1,600);
let vw=0,vh=0;function size(){const b=document.getElementById('view').getBoundingClientRect();if(b.width===vw&&b.height===vh)return;vw=b.width;vh=b.height;R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.setSize(vw,vh);cam.aspect=vw/vh;cam.updateProjectionMatrix();}
// test character (placeholder, 1.55 m)
const hero=new THREE.Group();scene.add(hero);
const part=(g,c,x,y,z,p=hero)=>{const m=new THREE.Mesh(g,lam(c,{emissive:c,emissiveIntensity:.28}));m.position.set(x,y,z);p.add(m);return m;};
const legs=[-.11,.11].map(x=>{const h=new THREE.Group();h.position.set(x,.58,0);hero.add(h);part(new THREE.CapsuleGeometry(.085,.4,4,10),0x4a5578,0,-.29,0,h);return h;});
part(new THREE.CapsuleGeometry(.23,.34,6,14),0x3f8f6a,0,.84,0);part(new THREE.SphereGeometry(.25,20,16),0xf0c19a,0,1.33,0);part(new THREE.SphereGeometry(.26,20,12,0,6.283,0,1.25),0x2a1c18,0,1.36,-.02);
for(const x of [-.085,.085])part(new THREE.SphereGeometry(.032,8,8),0x1a1010,x,1.34,.232);
const shadowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,3,32,32,31);q.addColorStop(0,'rgba(0,0,0,.65)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
const blob=part(new THREE.PlaneGeometry(.8,.8),0,0,.015,0);blob.material=new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});blob.rotation.x=-Math.PI/2;
const T=HY+w.hall.top;
// places: [hero x,y,z, facing, camera target, yaw, pitch, distance, fov]
const PLACES={
 'qddam':{p:[0,null,13],t:[.2,8.2,0],yaw:-.415,pit:-.16,dist:40,fov:48,free:true},
 'limen':{p:[11,null,2],t:[0,5.5,-4],yaw:1.35,pit:.1,dist:30,free:true},
 'lour':{p:[3,null,-18],t:[0,5.5,-8],yaw:2.85,pit:.14,dist:19,fov:64,free:true},
 'lisr':{p:[-11,null,0],t:[0,5.5,-4],yaw:-1.5,pit:.1,dist:30,free:true},
 'mn-lfou9':{p:[0,null,13],t:[0,4,-1],yaw:-.5,pit:.75,dist:48,free:true},
 'salon':{p:[-4.2,HY,.2],face:-2.3,zone:'salon',free:true,t:[-6.75,2.05,-1.85],yaw:.72,pit:.36,dist:4.7,fov:62},
 'qddam-tv':{p:[-4.2,HY,.2],face:-2.3,zone:'salon',free:true,t:[-6.5,2.1,-.8],yaw:2.62,pit:.17,dist:3.15,fov:64},
 'couzina':{p:[3.75,HY,.7],face:2.2,zone:'cuisine',free:true,t:[6.1,2.15,-1.5],yaw:-.34,pit:.2,dist:4.7,fov:62},
 'tabla':{p:[3.75,HY,.7],face:2.2,zone:'cuisine',free:true,t:[5.95,2.2,-.25],yaw:.95,pit:.27,dist:2.9,fov:62},
 'tll-fou9':{p:[1.6,T,-10],face:Math.PI,zone:'in',free:true,t:[-.45,6.07,-11.85],yaw:.2,pit:.03,dist:1.9,fov:62},
 'tll-salon':{p:[-4.2,HY,.2],face:-2.3,zone:'salon',free:true,t:[-8.42,3.12,-4.15],yaw:.25,pit:.04,dist:1.8,fov:60},
 'tll-couzina':{p:[3.75,HY,.7],face:2.2,zone:'cuisine',free:true,t:[4.87,3.2,2.95],yaw:2.9,pit:.04,dist:1.9,fov:62},
 'mn-lbab':{p:[1.8,HY,.5],face:0,zone:'in',free:true,t:[0,2.75,3.9],yaw:3.09,pit:.07,dist:3.9,fov:60},
 'bab-ddar':{p:[0,HY,5.4],yaw:.12,pit:.1,dist:6.5},
 'hall':{p:[-.2,HY,-.7],face:Math.PI,yaw:0,pit:.13,dist:4.4,fov:62},
 'droj':{p:[-.25,HY+1.95,-6.5],face:Math.PI,yaw:.12,pit:.2,dist:3.6,fov:62},
 'lbab-lmsdoud':{p:[-1.2,T,-9.35],face:-2.2,yaw:1.12,pit:.17,dist:2.5,fov:62}};
const S={yaw:0,pit:.1,dist:6,fov:55,free:false,target:V(0,2,0)};
const keys={},stick={x:0,y:0};
function go(name){const P=PLACES[name];let [x,y,z]=P.p;if(y===null)y=w.ext.gy(x,z);hero.position.set(x,y,z);hero.rotation.y=P.face??0;S.yaw=P.yaw;S.pit=P.pit;S.dist=P.dist;S.fov=P.fov??55;S.free=!!P.free;S.zone=P.zone||'out';if(P.t)S.target.set(...P.t);
 document.querySelectorAll('[data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===name));zoneCheck();cam.userData.snap=true;}
const heroZone=()=>{const p=hero.position;return w.zoneOf({x:p.x,y:p.y+.1,z:p.z});};
function zoneCheck(){if(w.setZone(S.free?S.zone:heroZone()))cam.userData.snap=true;}
let walkPh=0,tvT=1.2;
function step(dt){let fx=(keys.right?1:0)-(keys.left?1:0)+stick.x,fz=(keys.down?1:0)-(keys.up?1:0)+stick.y;const L=Math.hypot(fx,fz);let moving=false;
 if(w.zone()==='salon'){tvT+=dt;w.rooms.salon.drawTV(tvT);w.rooms.salon.tvLight.intensity=17+Math.sin(tvT*9)*1.6+Math.sin(tvT*23)*1.1;}
 if(L>.15){if(S.free){S.free=false;S.dist=5.5;S.pit=.2;S.fov=55;}const k=Math.min(1,L)/L;fx*=k;fz*=k;const sp=2.4*dt,c=Math.cos(S.yaw),s=Math.sin(S.yaw),dx=(fx*c+fz*s)*sp,dz=(-fx*s+fz*c)*sp,p=hero.position;
  for(const [mx,mz] of [[dx,dz],[dx,0],[0,dz]]){if(!mx&&!mz)continue;const h=w.floorAt(p.x+mx,p.z+mz,p.y);if(h!==null){p.x+=mx;p.z+=mz;p.y=h;moving=true;break;}}
  let d=Math.atan2(dx,dz)-hero.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));hero.rotation.y+=d*Math.min(1,dt*12);zoneCheck();}
 walkPh=moving?walkPh+dt*9:0;legs[0].rotation.x=Math.sin(walkPh)*.6;legs[1].rotation.x=-legs[0].rotation.x;
 if(w.openDoors(hero.position))w.shadowsChanged();}
const smooth=V(0,0,0),camP=V(0,0,0);
function place(dt){const zone=S.free?S.zone:heroZone(),inside=zone==='in';
 const t=S.free?S.target:V(hero.position.x,hero.position.y+1.15,hero.position.z);
 if(cam.userData.snap)smooth.copy(t);else smooth.lerp(t,1-Math.exp(-dt*10));
 camP.set(Math.sin(S.yaw)*Math.cos(S.pit),Math.sin(S.pit),Math.cos(S.yaw)*Math.cos(S.pit)).multiplyScalar(S.dist).add(smooth);
 if(inside){camP.x=THREE.MathUtils.clamp(camP.x,-2.5,2.5);camP.z=THREE.MathUtils.clamp(camP.z,-11.75,3.7);camP.y=THREE.MathUtils.clamp(camP.y,HY+.3,8.1);if(hero.position.y>T-.3&&hero.position.z<w.hall.zt-4.8)camP.x=Math.min(camP.x,.85);}
 else if(w.rooms[zone]){const r=w.rooms[zone];camP.x=THREE.MathUtils.clamp(camP.x,r.x-3.05,r.x+3.05);camP.z=THREE.MathUtils.clamp(camP.z,w.RZ-3.45,w.RZ+3.45);camP.y=THREE.MathUtils.clamp(camP.y,HY+.35,HY+3.2);}
 else{const g=w.ext.gy(camP.x,camP.z)+.4;if(camP.y<g)camP.y=g;}
 cam.position.copy(camP);cam.lookAt(smooth);if(cam.fov!==S.fov){cam.fov=S.fov;cam.updateProjectionMatrix();}cam.userData.snap=false;}
// input
const map={ArrowUp:'up',KeyW:'up',KeyZ:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',KeyQ:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{if(map[e.code]){keys[map[e.code]]=true;e.preventDefault();}});addEventListener('keyup',e=>{if(map[e.code])keys[map[e.code]]=false;});addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const ptr=new Map();let pinch=0;
el.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);});
el.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];ptr.set(e.pointerId,n);
 if(ptr.size===1){S.yaw-=(n[0]-o[0])*.006;S.pit=THREE.MathUtils.clamp(S.pit+(n[1]-o[1])*.004,-.3,1.35);}else{const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;}});
for(const t of ['pointerup','pointercancel'])el.addEventListener(t,e=>{ptr.delete(e.pointerId);pinch=0;});
const zoom=k=>S.dist=THREE.MathUtils.clamp(S.dist*k,1.6,70);
el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001));},{passive:false});
const pad=document.getElementById('pad'),nub=document.getElementById('nub');let pid=null;
const setStick=e=>{const b=pad.getBoundingClientRect();let x=(e.clientX-b.left-b.width/2)/(b.width*.36),y=(e.clientY-b.top-b.height/2)/(b.height*.36);const L=Math.hypot(x,y);if(L>1){x/=L;y/=L;}stick.x=x;stick.y=y;nub.style.transform=`translate(${x*30}px,${y*30}px)`;};
pad.addEventListener('pointerdown',e=>{pid=e.pointerId;pad.setPointerCapture(pid);setStick(e);});pad.addEventListener('pointermove',e=>{if(e.pointerId===pid)setStick(e);});
for(const t of ['pointerup','pointercancel'])pad.addEventListener(t,()=>{pid=null;stick.x=stick.y=0;nub.style.transform='';});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{go(b.dataset.go);b.blur();});
const clock=new THREE.Clock();
function draw(){const dt=Math.min(.05,clock.getDelta());size();step(dt);place(dt);w.render(cam);}
size();go('qddam');draw();document.getElementById('load').remove();
const test=new URLSearchParams(location.search).has('test');
window.api={go,S,hero,w,keys,stick,cam,still(){cam.userData.snap=true;size();place(.016);w.render(cam);},sim(sx,sy,sec){stick.x=sx;stick.y=sy;for(let i=0;i<sec*30;i++){step(1/30);place(1/30);}stick.x=stick.y=0;}};
if(!test)R.setAnimationLoop(draw);window.ready=true;
