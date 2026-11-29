import {THREE,R,rnd,V,tex,speckle,wood,lam,box,bar,glow,vignette,W,H} from '../lib.js';
export function buildDoor(s){
const peel=(rx,ry,base='#7f8671')=>tex(512,1024,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);speckle(g,w,h,900,['#3a4034','#a9ad94','#23281f'],2,30,.3);
 for(let i=0;i<60;i++){let x=rnd(0,w),y=rnd(0,h);const r=rnd(6,52);g.beginPath();for(let k=0;k<=14;k++){const a=k/14*6.283,q=r*rnd(.35,1.3);k?g.lineTo(x+Math.cos(a)*q*.6,y+Math.sin(a)*q*1.5):g.moveTo(x+q*.6,y);}g.fillStyle=['#3c382a','#565240','#c3c3ab','#2b2a20'][Math.floor(rnd(0,4))];g.globalAlpha=rnd(.45,.9);g.fill();g.strokeStyle='rgba(215,218,196,.55)';g.lineWidth=1.5;g.stroke();g.globalAlpha=1;}
 for(let i=0;i<70;i++){const x=rnd(0,w),y=rnd(0,h),q=g.createLinearGradient(0,y,0,y+260);q.addColorStop(0,'rgba(20,18,8,.4)');q.addColorStop(1,'rgba(20,18,8,0)');g.fillStyle=q;g.fillRect(x,y,rnd(2,9),260);}
 g.strokeStyle='rgba(12,14,8,.55)';g.lineWidth=1.4;for(let i=0;i<40;i++){let x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){x+=rnd(-14,14);y+=rnd(5,34);g.lineTo(x,y);}g.stroke();}},rx,ry);
const wallM=lam(0xffffff,{map:peel(1,1)}),jamb=lam(0x8f948a,{map:peel(.5,1,'#80857a')}),dw=lam(0xffffff,{map:wood('#4a3220',6,1,1),roughness:.55}),dw2=lam(0xffffff,{map:wood('#2f2014',3,1,1),roughness:.65}),hi=lam(0xffffff,{map:wood('#5c4126',2,1,1),roughness:.55}),floorM=lam(0xffffff,{map:wood('#2c241a',7,2,1)}),metal=lam(0x59544a,{roughness:.38,metalness:.8}),brass=lam(0x8a6f34,{roughness:.35,metalness:.75}),black=lam(0x050605);
box(s,2.1,3.5,.04,black,0,1.75,-.09);
// jambs and mouldings
for(const k of [-1,1]){box(s,.2,3.36,.22,jamb,k*.92,1.68,.06);box(s,.05,3.36,.08,jamb,k*.85,1.68,.19);box(s,.05,3.36,.08,jamb,k*1.01,1.68,.19);box(s,.26,.34,.28,jamb,k*.92,.17,.08);}
box(s,2.12,.2,.24,jamb,0,3.38,.07);box(s,2.3,.07,.32,jamb,0,3.52,.08);
// door with 4 recessed panels
box(s,1.64,3.25,.08,dw2,0,1.62,-.02);
for(const x of [-.74,0,.74])box(s,x?.17:.18,3.25,.07,dw,x,1.62,.045);
for(const [y,h] of [[.14,.28],[1.4,.24],[1.99,.16],[3.16,.19]])box(s,1.64,h,.072,dw,0,y,.047);
for(const x of [-.375,.375])for(const [y,h] of [[.78,1.0],[1.715,.39],[2.565,.99]]){const w=.56;for(const k of [-1,1]){box(s,.035,h,.05,hi,x+k*(w/2-.017),y,.05);box(s,w,.035,.05,hi,x,y+k*(h/2-.017),.05);}box(s,w-.2,h-.17,.04,dw,x,y,.04);}
// claw scratches: tapered pale gouges
function claw(x,y,len,ang,wd){const sh=new THREE.Shape();sh.moveTo(0,len/2);sh.quadraticCurveTo(wd,len*.1,wd*.2,-len/2);sh.quadraticCurveTo(-wd*.4,0,0,len/2);
 for(const [dx,dy,col,z] of [[.008,-.006,0x140b04,.099],[0,0,0xd2a56a,.101]]){const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,10),lam(col,{emissive:col,emissiveIntensity:.08}));m.position.set(x+dx,y+dy,z);m.rotation.z=ang;s.add(m);}}
for(const [cx,cy,n,len,ang] of [[.2,2.25,4,.62,-.55],[-.22,1.62,4,.72,-.5],[-.28,1.08,3,.55,-.6],[.42,1.35,2,.3,-.4]])for(let i=0;i<n;i++)claw(cx+(i-(n-1)/2)*.085,cy+(i%2)*.04+rnd(-.03,.03),len*rnd(.65,1),ang+rnd(-.06,.06),rnd(.016,.028));
for(let i=0;i<26;i++)claw(rnd(-.6,.6),rnd(.4,2.7),rnd(.04,.17),rnd(-.9,-.2),.006);
// chains
function chain(a,b,sag){const c=new THREE.QuadraticBezierCurve3(a,a.clone().add(b).multiplyScalar(.5).add(V(0,-sag*2,.03)),b),n=Math.floor(c.getLength()/.052);
 for(let i=0;i<=n;i++){const u=i/n,p=c.getPointAt(u),t=c.getTangentAt(u),m=new THREE.Mesh(new THREE.TorusGeometry(.03,.0095,8,14),metal);m.scale.x=1.35;m.position.copy(p);m.quaternion.setFromUnitVectors(V(1,0,0),t);m.rotateX(i%2?1.45:.12);m.castShadow=true;s.add(m);}}
const hook=(x,y)=>{box(s,.1,.14,.03,metal,x,y,.11);const t=new THREE.Mesh(new THREE.TorusGeometry(.045,.014,8,18),metal);t.position.set(x,y,.14);s.add(t);};
const A=V(-.56,1.95,.15),M=V(.14,1.66,.17),B=V(.66,1.84,.15);hook(A.x,A.y);hook(B.x,B.y);hook(M.x,M.y);
chain(A,M,.06);chain(M,B,.1);chain(A,V(.3,1.62,.16),.14);chain(M,V(.27,1.36,.17),.015);chain(M,V(.08,1.4,.17),.0);
function lock(x,y,k,rz){const g=new THREE.Group();g.position.set(x,y,.2);g.rotation.z=rz;g.scale.setScalar(k);s.add(g);const sh=new THREE.Mesh(new THREE.TorusGeometry(.065,.018,10,20,Math.PI),metal);sh.position.y=.075;g.add(sh);for(const d of [-.065,.065])bar(g,V(d,.03,0),V(d,.078,0),.018,metal);
 const sp=new THREE.Shape();sp.moveTo(-.1,.04);sp.lineTo(.1,.04);sp.lineTo(.1,-.07);sp.quadraticCurveTo(.08,-.14,0,-.15);sp.quadraticCurveTo(-.08,-.14,-.1,-.07);sp.lineTo(-.1,.04);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sp,{depth:.05,bevelEnabled:true,bevelSize:.008,bevelThickness:.008}),brass);m.position.z=-.025;m.castShadow=true;g.add(m);box(g,.018,.05,.02,black,0,-.055,.04);const c=new THREE.Mesh(new THREE.CircleGeometry(.018,12),black);c.position.set(0,-.035,.036);g.add(c);}
lock(.1,1.5,1.05,.12);lock(.28,1.24,.92,-.16);
// slide bolt and knob
box(s,.4,.075,.05,metal,.55,1.98,.12);for(const x of [.4,.55,.72])box(s,.05,.13,.07,metal,x,1.98,.12);bar(s,V(.5,1.98,.16),V(.5,1.88,.17),.018,metal);
const kb=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),brass);kb.position.set(.7,1.5,.17);s.add(kb);box(s,.09,.22,.02,metal,.7,1.46,.095);
// cardboard boxes and planks
const card=lam(0xffffff,{map:tex(256,256,(g,w,h)=>{g.fillStyle='#8a7048';g.fillRect(0,0,w,h);speckle(g,w,h,300,['#000','#c2a676','#4a3a20'],2,16,.28);g.fillStyle='rgba(190,170,130,.45)';g.fillRect(110,0,36,h);g.strokeStyle='rgba(30,20,6,.7)';g.lineWidth=7;g.strokeRect(0,0,w,h);})});
for(const [x,y,z,w,h,d,ry,rz] of [[-1.22,.19,.45,.55,.36,.45,.35,0],[-1.2,.5,.4,.4,.28,.36,-.2,.04],[1.25,.2,.45,.5,.38,.42,-.3,0]]){box(s,w,h,d,card,x,y,z,{ry,rz});box(s,w*.5,.02,d,card,x+w*.2,y+h/2+.07,z,{ry,rz:.35+rz});}
for(let i=0;i<26;i++)box(s,rnd(.03,.17),.012,rnd(.02,.08),i%3?floorM:jamb,rnd(-1.2,1.2),.02,rnd(.2,1.1),{ry:rnd(0,3)});
// cobwebs
const web=new THREE.LineBasicMaterial({color:0xd5dccf,transparent:true,opacity:.55,depthWrite:false});
function cob(o,u,v,n){const spokes=[...Array(n)].map((_,i)=>{const t=i/(n-1);return u.clone().multiplyScalar(1-t).addScaledVector(v,t).multiplyScalar(rnd(.75,1.15));});const pts=[];
 for(const p of spokes)pts.push(o,o.clone().add(p));for(let r=.12;r<1;r+=rnd(.07,.12))for(let i=0;i<n-1;i++){const a=o.clone().addScaledVector(spokes[i],r),b=o.clone().addScaledVector(spokes[i+1],r),m=a.clone().add(b).multiplyScalar(.5).lerp(o,.12);pts.push(a,m,m,b);}
 s.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),web));}
cob(V(-1.05,3.5,.24),V(.75,0,0),V(0,-.75,0),8);cob(V(1.05,3.5,.24),V(-.65,0,0),V(0,-.6,0),7);
const sp=new THREE.SpotLight(0xd8e0c0,15,9,.55,.9,1.5);sp.position.set(.9,3.2,2.7);sp.target.position.set(.1,1.45,0);sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.bias=-.0005;sp.shadow.normalBias=.02;s.add(sp,sp.target);
const cold=new THREE.PointLight(0x4f8f80,5,4,1.6);cold.position.set(-1.3,1.5,.8);s.add(cold);
// dark smoke creeping at the foot of the door
for(let i=0;i<230;i++){const t=rnd(),x=.28+(rnd(-1,1))*(.55*(1-t)+.06)+Math.sin(t*5)*.14;glow(s,0x010202,x,t*t*.95+.06,rnd(.2,.55),rnd(.12,.42)*(1-t*.5),rnd(.08,.26),rnd(.18,.42),false);}
for(let i=0;i<30;i++)glow(s,0x8fb0a0,rnd(-1.2,1.3),rnd(.05,.4),rnd(.4,1.8),rnd(.4,1),rnd(.1,.26),rnd(.03,.08),false);
for(let i=0;i<130;i++)glow(s,0xdfeacc,rnd(-.9,1.1),rnd(.3,3),rnd(.5,2.4),.012,.012,rnd(.2,.7));
}
