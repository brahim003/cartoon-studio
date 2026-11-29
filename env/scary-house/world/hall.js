import {THREE,R,rnd,V,tex,speckle,wood,lam,box,bar,glow,vignette,W,H} from '../lib.js';
export function buildHall(s){
const paper=(rx,ry)=>tex(512,512,(g,w,h)=>{g.fillStyle='#59503a';g.fillRect(0,0,w,h);g.strokeStyle='rgba(35,24,10,.5)';g.fillStyle='rgba(190,160,100,.22)';
 for(let r=0;r<5;r++)for(let c=-1;c<5;c++){const x=c*128+(r%2)*64+32,y=r*102+50;g.save();g.translate(x,y);g.lineWidth=3;for(const k of [-1,1]){g.beginPath();g.moveTo(0,36);g.bezierCurveTo(k*50,20,k*40,-30,0,-42);g.bezierCurveTo(k*14,-12,k*26,8,0,36);g.stroke();g.fill();g.beginPath();g.arc(k*34,26,11,0,5);g.stroke();}g.restore();}
 speckle(g,w,h,500,['#000','#2a1c08','#8f7a50'],1,9,.24);for(let i=0;i<14;i++){const x=rnd(0,w),q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(10,6,2,.35)');q.addColorStop(rnd(.3,.9),'rgba(10,6,2,0)');g.fillStyle=q;g.fillRect(x,0,rnd(3,20),h);}},rx,ry);
const wallM=lam(0xffffff,{map:paper(3,3)}),W1=lam(0xffffff,{map:wood('#4a2f1c',5,1,1)}),W2=lam(0xffffff,{map:wood('#2e1d11',3,1,1)}),floorM=lam(0xffffff,{map:wood('#3b2616',8,2,3),roughness:.65}),gold=lam(0x7a6038,{roughness:.45,metalness:.55}),iron=lam(0x14100c,{roughness:.5,metalness:.6});
box(s,5.7,.2,16,floorM,0,-.11,.8);
const XL=-2.75,XR=2.75;
const OA=3.85,OB=5.35;for(const x of [XL-.1,XR+.1]){box(s,.2,7.2,OA+7.2,wallM,x,3.5,(OA-7.2)/2);box(s,.2,7.2,8.8-OB,wallM,x,3.5,(OB+8.8)/2);box(s,.2,4.5,1.5,wallM,x,4.85,4.6);}
 for(const k of [-1,1]){for(const z of [OA,OB])box(s,.3,2.62,.14,W2,k*2.8,1.31,z);box(s,.3,.18,1.74,W2,k*2.8,2.66,4.6);box(s,.34,.07,1.9,W1,k*2.8,2.78,4.6);
  const tint=k<0?['#1d4a50','#04090b']:['#6a4414','#0c0702'];const t=tex(256,384,(g)=>{const q=g.createRadialGradient(128,200,10,128,200,230);q.addColorStop(0,tint[0]);q.addColorStop(1,tint[1]);g.fillStyle=q;g.fillRect(0,0,256,384);});const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.6),new THREE.MeshBasicMaterial({map:t,fog:false}));m.position.set(k*2.9,1.3,4.6);m.rotation.y=-k*Math.PI/2;s.add(m);}box(s,5.7,7.2,.2,wallM,0,3.5,-7.2);box(s,5.9,.1,16,W2,0,7.07,.8);
for(const k of [-1,1])box(s,1.95,7.1,.1,wallM,k*1.925,3.5,8.68);box(s,1.9,4.2,.1,wallM,0,4.95,8.68);for(const k of [-1,1])box(s,.14,2.9,.2,W2,k*1.0,1.45,8.62);box(s,2.15,.16,.22,W2,0,2.93,8.62);
for(const k of [-1,1])box(s,1.7,1.05,.12,W2,k*1.95,.52,8.6);
for(let z=-6;z<8.6;z+=2.2)box(s,5.6,.2,.22,W2,0,7.02,z);
for(const k of [-1,1]){const x=k*2.7;for(const [a,b] of [[-7.1,3.78],[5.42,8.7]]){box(s,.12,1.05,b-a,W2,x,.52,(a+b)/2);for(const y of [.05,1.08])box(s,.18,.12,b-a,W1,x,y,(a+b)/2);}box(s,.18,.12,15.8,W1,x,6.9,.8);for(let z=-6.6;z<8.4;z+=.85)if(z<3.4||z>5.7)box(s,.15,.72,.58,W1,x,.55,z);}
// staircase
const N=17,run=.34,rise=.195,z0=1.6,sw=2.25,cx=-.25;
for(let i=0;i<N;i++){const y=(i+1)*rise,z=z0-i*run;box(s,sw,y,run,W2,cx,y/2,z-run/2);box(s,sw+.08,.06,run+.07,W1,cx,y+.01,z-run/2+.02);}
const top=N*rise,zt=z0-N*run;
box(s,5.6,.18,zt+7.2,W1,0,top-.09,(zt-7.2)/2);
for(const k of [-1,1]){const x=cx+k*(sw/2+.1),a=V(x,.05,z0+.15),b=V(x,top+.05,zt);const mid=a.clone().add(b).multiplyScalar(.5),L=a.distanceTo(b),ang=Math.atan2(b.y-a.y,a.z-b.z);
 box(s,.16,.4,L,W2,mid.x,mid.y+.08,mid.z,{rx:ang});
 for(let i=0;i<N;i++){const z=z0-i*run-run/2,y=(i+1)*rise;bar(s,V(x,y,z),V(x,y+.86,z),.032,W2,.022,7);}
 bar(s,V(x,1.07,z0-.1),V(x,top+.9,zt),.065,W1);bar(s,V(x,1.14,z0-.1),V(x,top+.97,zt),.022,gold);
 box(s,.24,1.35,.24,W1,x,.68,z0+.16);box(s,.32,.1,.32,W2,x,1.38,z0+.16);const ball=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),W1);ball.position.set(x,1.54,z0+.16);s.add(ball);}
// upper gallery on the right + dark beam over it
const gz=-2.2,gy=top+.35;
box(s,1.85,.34,.3,W2,1.85,gy-.1,gz);box(s,1.85,.18,4.8,W2,1.85,gy-.1,gz-2.4);
for(let x=1.0;x<=2.7;x+=.17)bar(s,V(x,gy,gz),V(x,gy+.95,gz),.028,iron,.028,6);bar(s,V(.95,gy+.98,gz),V(2.75,gy+.98,gz),.065,W1);
for(let z=gz;z>-6.9;z-=.2)bar(s,V(.98,gy,z),V(.98,gy+.95,z),.028,iron,.028,6);bar(s,V(.98,gy+.98,gz),V(.98,gy+.98,-6.9),.065,W1);
box(s,.28,gy,.28,W2,1.02,gy/2,gz);
// upper flight going up to the right, from the gallery
{const a=V(.98,4.75,-2.3),b=V(2.8,6.35,-.6),d=b.clone().sub(a),mid=a.clone().add(d.clone().multiplyScalar(.5));
 const q=new THREE.Quaternion().setFromUnitVectors(V(1,0,0),d.clone().normalize());const st=box(s,d.length(),.34,.2,W2,mid.x,mid.y,mid.z);st.quaternion.copy(q);
 for(let i=0;i<=14;i++){const p=a.clone().addScaledVector(d,i/14);bar(s,p.clone().add(V(0,.1,0)),p.clone().add(V(0,.92,0)),.03,iron,.03,6);}
 bar(s,a.clone().add(V(0,.95,0)),b.clone().add(V(0,.95,0)),.065,W1);
 for(let i=0;i<12;i++){const p=a.clone().addScaledVector(d,(i+.5)/12);box(s,.2,.07,.9,W2,p.x+.12,p.y-.1,p.z-.42,{ry:-.75});}}
// window at the top
const winT=tex(256,384,(g)=>{const q=g.createLinearGradient(0,0,0,384);q.addColorStop(0,'#cfe2f2');q.addColorStop(1,'#4d6a86');g.fillStyle=q;g.fillRect(0,0,256,384);g.strokeStyle='rgba(10,16,24,.8)';g.lineWidth=5;for(let i=0;i<9;i++){g.beginPath();let x=rnd(0,256),y=384;g.moveTo(x,y);for(let k=0;k<5;k++){x+=rnd(-40,40);y-=rnd(30,80);g.lineTo(x,y);g.lineWidth=5-k;}g.stroke();}});
const wx=-.45,wy=4.75;const wm=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.5),new THREE.MeshBasicMaterial({map:winT,color:0xb8cbe0}));wm.position.set(wx,wy,-7.07);wm.userData.portal={dir:'back'};s.add(wm);
for(const dx of [-.55,-.17,.17,.55])box(s,Math.abs(dx)>.4?.12:.05,1.6,.08,W2,wx+dx,wy,-7.02);for(const dy of [-.8,-.27,.27,.8])box(s,1.2,Math.abs(dy)>.5?.12:.05,.08,W2,wx,wy+dy,-7.02);
glow(s,0x7ea6d8,wx,wy,-6.7,3,3.6,.1);const wl=new THREE.PointLight(0x7fa8e0,14,9,1.6);wl.position.set(wx,wy,-6.2);s.add(wl);

// portraits
function portrait(i){return tex(256,320,(g,w,h)=>{const q=g.createRadialGradient(128,130,10,128,160,230);q.addColorStop(0,['#5a4a2c','#43422f','#58372a'][i%3]);q.addColorStop(1,'#0d0a06');g.fillStyle=q;g.fillRect(0,0,w,h);
 if(i%4===3){g.fillStyle='#17180e';for(let k=0;k<30;k++){g.beginPath();g.ellipse(rnd(0,256),rnd(190,300),rnd(15,60),rnd(10,40),0,0,7);g.fill();}g.fillStyle='#8b7a4a';g.globalAlpha=.5;g.beginPath();g.arc(180,80,22,0,7);g.fill();g.globalAlpha=1;}
 else{g.fillStyle=['#14100c','#1d1622','#201410'][i%3];g.beginPath();g.moveTo(40,320);g.quadraticCurveTo(52,200,128,196);g.quadraticCurveTo(204,200,216,320);g.fill();g.fillStyle='#b5a58a';g.beginPath();g.moveTo(108,196);g.lineTo(128,236);g.lineTo(148,196);g.fill();
  g.fillStyle='#a88b6a';g.beginPath();g.ellipse(128,140,36,48,0,0,7);g.fill();g.fillStyle=['#1c120a','#8a8378','#2e1a0e'][i%3];g.beginPath();g.ellipse(128,108,44,28,0,Math.PI,0);g.fill();g.fillRect(84,104,14,52);g.fillRect(158,104,14,52);g.fillStyle='#150d08';for(const x of [114,142]){g.beginPath();g.ellipse(x,136,5,3,0,0,7);g.fill();}g.fillRect(116,164,24,3);}
 speckle(g,w,h,160,['#000','#7a6640'],1,10,.3);});}
function frame(x,y,z,w,h,ry,i,oval=false){if(Math.abs(x)>2.6){w*=1.18;h*=1.18;if(z>3.2&&z<5.95&&y<3.25){y+=3.25-y+h*.2;}}const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;s.add(g);
 if(oval){const t=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,10,36),gold);t.scale.set(w,h,1);t.position.z=.05;g.add(t);const c=new THREE.Mesh(new THREE.CircleGeometry(.5,36),lam(0xffffff,{map:portrait(i),emissive:0xffffff,emissiveMap:portrait(i),emissiveIntensity:.12}));c.scale.set(w,h,1);c.position.z=.03;g.add(c);return;}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lam(0xffffff,{map:portrait(i),emissive:0xffffff,emissiveMap:portrait(i),emissiveIntensity:.12}));m.position.z=.04;g.add(m);
 for(const k of [-1,1]){box(g,w+.14,.08,.1,gold,0,k*(h/2+.03),.05);box(g,.08,h+.14,.1,gold,k*(w/2+.03),0,.05);box(g,w+.04,.025,.12,W2,0,k*(h/2-.02),.055);box(g,.025,h,.12,W2,k*(w/2-.02),0,.055);}}
let n=0;
// left wall, hung along the stairs
for(const [z,y,w,h,o] of [[4.6,2.0,.7,.9],[4.7,3.2,.55,.55,1],[3.45,2.6,.5,.65],[2.5,1.9,.55,.7],[2.4,3.35,.8,.62],[1.35,2.75,.46,.46,1],[.45,2.35,.55,.72],[.35,3.55,.5,.4],[-.65,3.1,.5,.64],[-1.6,4.0,.62,.8],[-2.7,3.9,.45,.55],[-3.7,5.5,.6,.76],[5.7,2.7,.6,.76],[6.9,2.2,.5,.65],[1.5,4.15,.55,.7],[3.4,4.0,.7,.55]])frame(XL+.02,y,z,w,h,Math.PI/2,n++,!!o);
for(const [z,y,w,h] of [[2.6,2.55,.95,1.15],[1.25,3.5,.65,.5],[3.9,3.5,.55,.7],[3.9,1.9,.5,.62],[1.2,2.2,.42,.5],[5.2,2.8,.8,1.0],[-.2,3.65,.45,.55]])frame(XR-.02,y,z,w,h,-Math.PI/2,n++);
for(const [x,y,w,h] of [[1.8,top+1.9,.6,.75],[2.35,2.2,.4,.5],[.75,top+2.05,.45,.58],[-1.9,top+1.9,.55,.7]])frame(x,y,-7.07,w,h,0,n++);
// right doors
function door(z,w){const g=new THREE.Group();g.position.set(XR-.04,0,z);g.rotation.y=-Math.PI/2;s.add(g);box(g,w+.24,2.75,.08,W2,0,1.37,0);box(g,w,2.6,.1,W1,0,1.3,.02);
 for(const x of [-w/4,w/4])for(const [y,hh] of [[.6,.7],[1.5,.7],[2.25,.42]]){box(g,w*.36,hh,.05,W2,x,y,.08);box(g,w*.28,hh-.12,.05,W1,x,y,.1);}
 box(g,.03,2.55,.14,W2,0,1.3,.04);const k=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),gold);k.position.set(.1,1.18,.18);g.add(k);}
door(.35,1.35);door(-5.2,1.0);
// corridor lamp beyond the stairs (right)
const sc=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),new THREE.MeshBasicMaterial({color:0xffc070}));sc.position.set(1.75,2.05,-3.5);s.add(sc);glow(s,0xff9c3c,1.75,2.05,-3.4,1.1,1.1,.75);
const sl=new THREE.PointLight(0xffa04a,9,6,1.6);sl.position.set(1.8,2.1,-3.3);s.add(sl);box(s,.1,.28,.1,gold,1.75,1.88,-3.5);
// hanging lantern
const L=V(-.1,4.95,1.0),lg=new THREE.Group();lg.position.copy(L);s.add(lg);
for(let i=0;i<20;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.045,.011,6,12),iron);t.position.y=.42+i*.075;t.rotation.y=i%2*Math.PI/2;lg.add(t);}
const gm=new THREE.Mesh(new THREE.CylinderGeometry(.19,.13,.44,6),new THREE.MeshBasicMaterial({color:0xffcf82,transparent:true,opacity:.82}));lg.add(gm);
for(let k=0;k<6;k++){const a=k/6*6.283+.52;bar(lg,V(Math.sin(a)*.2,.23,Math.cos(a)*.2),V(Math.sin(a)*.135,-.23,Math.cos(a)*.135),.014,gold);}
for(const [r,r2,h,y] of [[.25,.06,.17,.31],[.2,.2,.04,.23],[.15,.15,.05,-.24],[.02,.1,.12,-.33]]){const c=new THREE.Mesh(new THREE.CylinderGeometry(r2,r,h,6),gold);c.position.y=y;lg.add(c);}
glow(s,0xffb45c,L.x,L.y,L.z+.2,1.1,1.1,.85);glow(s,0xff9a3c,L.x,L.y,L.z+.1,3.4,3.4,.22);
const pl=new THREE.PointLight(0xffb866,34,15,1.5);pl.position.set(L.x,L.y-.35,L.z);pl.castShadow=true;pl.shadow.mapSize.set(2048,2048);pl.shadow.bias=-.001;pl.shadow.normalBias=.03;s.add(pl);
const f=new THREE.PointLight(0xd89a60,9,11,1.5);f.position.set(.4,2.6,5.2);s.add(f);
s.add(new THREE.HemisphereLight(0x7b86a0,0x201208,.42));
// dust
for(let i=0;i<150;i++)glow(s,0xffd8a0,rnd(-1.6,1.6),rnd(.5,5.2),rnd(-1,4),.02,.02,rnd(.2,.6));
return {top,zt,z0,run,N,rise,cx,sw};}
