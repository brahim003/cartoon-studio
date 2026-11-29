import * as THREE from 'three';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {THREE,mergeGeometries};
export const W=1080,H=1920;
export const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;document.body.appendChild(R.domElement);
let seed=11;export const rnd=(a=0,b=1)=>a+(b-a)*((seed=(seed*16807)%2147483647)/2147483647);
export const V=(...a)=>new THREE.Vector3(...a);
export const tex=(w,h,draw,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t;};
export const speckle=(g,w,h,n,cols,rmin,rmax,al=.25)=>{for(let i=0;i<n;i++){g.globalAlpha=rnd(.03,al);g.fillStyle=cols[Math.floor(rnd(0,cols.length))];g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(rmin,rmax),rnd(rmin,rmax),rnd(0,3),0,7);g.fill();}g.globalAlpha=1;};
export const wood=(base,planks=4,rx=1,ry=1)=>tex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.strokeStyle=rnd()<.6?'rgba(0,0,0,'+rnd(.05,.3)+')':'rgba(255,215,160,'+rnd(.03,.13)+')';g.lineWidth=rnd(.5,3);const x=rnd(0,w),y=rnd(-100,h);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+rnd(-9,9),y+60,x+rnd(-9,9),y+120,x+rnd(-5,5),y+rnd(80,260));g.stroke();}
 g.fillStyle='rgba(0,0,0,.5)';for(let i=1;i<planks;i++)g.fillRect(i*w/planks,0,3,h);speckle(g,w,h,60,['#000'],3,30,.2);},rx,ry);
export const lam=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.92,metalness:0,...o});
export function box(p,w,h,d,mat,x,y,z,o={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);if(o.ry)m.rotation.y=o.ry;if(o.rx)m.rotation.x=o.rx;if(o.rz)m.rotation.z=o.rz;m.castShadow=m.receiveShadow=true;p.add(m);return m;}
export function bar(p,a,b,r,mat,r2=r,n=8){const d=b.clone().sub(a),m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r,d.length(),n),mat);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());m.castShadow=m.receiveShadow=true;p.add(m);return m;}
const puffs={};
export function glow(p,color,x,y,z,sx,sy,op=1,add=true){const k='g';puffs[k]||=tex(256,256,(g)=>{const q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,256,256);});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffs[k],color,opacity:op,transparent:true,depthWrite:false,fog:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.set(sx,sy,1);p.add(s);return s;}
export const vignette=(g,a=.6,inner=520)=>{const q=g.createRadialGradient(540,980,inner,540,980,1250);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,3,8,'+a+')');g.fillStyle=q;g.fillRect(0,0,W,H);};
