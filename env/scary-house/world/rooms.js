import {THREE,rnd,V,tex,speckle,wood,lam,box,bar,glow} from '../lib.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const RW=6.4,RD=7.2,RH=3.45,DZ=.4,DW=1.5,DH=2.6;
const std=(c,o={})=>lam(c,o);
function soft(p,w,h,d,m,x,y,z,r=.08,o={}){const q=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.1,h/2.1,d/2.1)),m);q.position.set(x,y,z);q.rotation.set(o.rx||0,o.ry||0,o.rz||0);q.castShadow=q.receiveShadow=true;p.add(q);return q;}
function cyl(p,r1,r2,h,m,x,y,z,n=20,open=false){const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n,1,open),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q;}
function ball(p,r,m,x,y,z,s){const q=new THREE.Mesh(new THREE.SphereGeometry(r,18,12),m);q.position.set(x,y,z);if(s)q.scale.set(...s);q.castShadow=true;p.add(q);return q;}
const flat=(p,w,h,m,x,y,z,ry=0)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=ry;p.add(q);return q;};
// room shell; door side: +1 = door on the +x wall, -1 = on the -x wall
function shell(s,side,wallM,floorM,ceilM,trim){
 box(s,RW,.2,RD,floorM,0,-.1,0);box(s,RW,.1,RD,ceilM,0,RH+.05,0);
 for(const z of [-RD/2-.1,RD/2+.1])box(s,RW+.4,RH,.2,wallM,0,RH/2,z);
 box(s,.2,RH,RD,wallM,-side*(RW/2+.1),RH/2,0);
 const x=side*(RW/2+.1),a=DZ-DW/2,b=DZ+DW/2;
 box(s,.2,RH,a+RD/2,wallM,x,RH/2,(a-RD/2)/2);box(s,.2,RH,RD/2-b,wallM,x,RH/2,(b+RD/2)/2);box(s,.2,RH-DH,DW,wallM,x,(RH+DH)/2,DZ);
 for(const z of [a,b])box(s,.28,DH,.12,trim,x,DH/2,z);box(s,.28,.14,DW+.24,trim,x,DH,DZ);
 // warm hall seen through the doorway
 const hallT=tex(256,384,(g)=>{const q=g.createRadialGradient(128,110,10,128,160,260);q.addColorStop(0,'#5a3816');q.addColorStop(1,'#0a0603');g.fillStyle=q;g.fillRect(0,0,256,384);g.fillStyle='rgba(20,10,4,.8)';for(let i=0;i<9;i++)g.fillRect(40+i*6,300-i*20,176-i*12,6);});
 flat(s,DW,DH,new THREE.MeshBasicMaterial({map:hallT,fog:false}),side*(RW/2+.19),DH/2,DZ,-side*Math.PI/2);
 // beams, skirting, cornice
 for(let z=-2.7;z<3;z+=1.8)box(s,RW,.14,.16,trim,0,RH-.07,z);
 for(const z of [-RD/2+.03,RD/2-.03]){box(s,RW,.14,.06,trim,0,.07,z);box(s,RW,.1,.08,trim,0,RH-.05,z);}
 box(s,.06,.14,RD,trim,-side*(RW/2-.03),.07,0);box(s,.08,.1,RD,trim,-side*(RW/2-.04),RH-.05,0);}
function nightWindow(s,x,y,z,w,h,ry,curtain,view){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;s.add(g);
 const t=tex(256,320,(q)=>{const k=q.createLinearGradient(0,0,0,320);k.addColorStop(0,'#16344d');k.addColorStop(1,'#4c7c96');q.fillStyle=k;q.fillRect(0,0,256,320);q.fillStyle='#e6f2ff';q.beginPath();q.arc(184,70,26,0,7);q.fill();q.strokeStyle='#04090d';for(let i=0;i<11;i++){let a=rnd(0,256),b=320;q.beginPath();q.moveTo(a,b);for(let n=0;n<6;n++){a+=rnd(-34,34);b-=rnd(20,60);q.lineWidth=7-n;q.lineTo(a,b);}q.stroke();}});
 flat(g,w,h,new THREE.MeshBasicMaterial({map:t,color:0xa9c4d8,fog:false}),0,0,.01).userData.portal=view;
 const f=std(0x1c120b);for(const dx of [-w/2,0,w/2])box(g,dx?.1:.05,h+.1,.07,f,dx,0,.04);for(const dy of [-h/2,.1,h/2])box(g,w+.1,dy===.1?.05:.1,.07,f,0,dy,.04);box(g,w+.3,.07,.2,f,0,-h/2-.07,.09);
 if(curtain){const cm=std(curtain,{side:THREE.DoubleSide});for(const k of [-1,1]){const pg=new THREE.PlaneGeometry(.52,h+.55,26,10),p=pg.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i),pinch=1-.45*Math.exp(-((v+h*.18)**2)/.07);p.setX(i,u*pinch+k*(1-pinch)*.2);p.setZ(i,Math.sin(u*38)*.045);}pg.computeVertexNormals();const m=new THREE.Mesh(pg,cm);m.position.set(k*(w/2+.12),-.08,.17);m.castShadow=true;g.add(m);}bar(g,V(-w/2-.5,h/2+.22,.18),V(w/2+.5,h/2+.22,.18),.028,std(0x7a6038,{metalness:.5,roughness:.4}));}
 glow(g,0x6f9fd0,0,0,.35,w*2.3,h*1.8,.07);return g;}
function picture(s,x,y,z,w,h,ry,kind){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;s.add(g);
 const t=tex(256,256,(q)=>{const k=q.createLinearGradient(0,0,0,256);k.addColorStop(0,['#4a5a52','#5a4630','#38404e'][kind%3]);k.addColorStop(1,'#14100a');q.fillStyle=k;q.fillRect(0,0,256,256);q.fillStyle='#10140e';for(let i=0;i<5;i++){q.beginPath();q.moveTo(-20,256);q.quadraticCurveTo(rnd(30,230),rnd(110,200),280,256);q.fill();}q.fillStyle='rgba(235,215,160,.6)';q.beginPath();q.arc(rnd(60,200),rnd(50,90),18,0,7);q.fill();speckle(q,256,256,200,['#000','#8a764a'],1,7,.3);});
 flat(g,w,h,std(0xffffff,{map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1}),0,0,.03);const gm=std(0x7a6038,{metalness:.5,roughness:.45});for(const k of [-1,1]){box(g,w+.12,.07,.08,gm,0,k*(h/2+.025),.04);box(g,.07,h+.12,.08,gm,k*(w/2+.025),0,.04);}}

export function buildSalon(s){
 const damask=tex(512,512,(g)=>{g.fillStyle='#2f4038';g.fillRect(0,0,512,512);for(let x=0;x<512;x+=64){g.fillStyle='rgba(10,18,14,.35)';g.fillRect(x,0,22,512);g.fillStyle='rgba(170,150,100,.16)';g.fillRect(x+28,0,3,512);for(let y=(x/64%2)*40+20;y<512;y+=80){g.beginPath();g.ellipse(x+45,y,8,20,0,0,7);g.fill();g.beginPath();g.arc(x+45,y+30,4,0,7);g.fill();}}speckle(g,512,512,500,['#000','#7a8a70'],1,10,.22);},3,1.5);
 const W1=std(0xffffff,{map:wood('#4a2f1c',4,1,1),roughness:.6}),W2=std(0xffffff,{map:wood('#2e1d11',3,1,1)}),brass=std(0x8a6f34,{metalness:.7,roughness:.35}),black=std(0x0a0807);
 shell(s,1,std(0xffffff,{map:damask}),std(0xffffff,{map:wood('#38241a',9,2,2),roughness:.6}),std(0xffffff,{map:wood('#241710',6,3,2)}),W2);
 // rug
 const rug=tex(512,640,(g)=>{g.fillStyle='#571f1c';g.fillRect(0,0,512,640);for(const [m,c,w] of [[12,'#c09a5a',10],[34,'#26302e',24],[62,'#c09a5a',5],[84,'#7a3328',18]]){g.strokeStyle=c;g.lineWidth=w;g.strokeRect(m,m,512-2*m,640-2*m);}g.save();g.translate(256,320);for(let i=5;i>0;i--){g.fillStyle=['#c09a5a','#571f1c','#26302e','#c09a5a','#7a3328'][i-1];g.beginPath();g.moveTo(0,-i*42);g.lineTo(i*30,0);g.lineTo(0,i*42);g.lineTo(-i*30,0);g.fill();}g.restore();for(let i=0;i<150;i++){g.fillStyle='rgba(200,165,100,.55)';g.save();g.translate(rnd(100,412),rnd(100,540));g.rotate(.785);g.fillRect(-4,-4,8,8);g.restore();}speckle(g,512,640,900,['#000','#d0b080'],1,5,.25);});
 const rg=new THREE.Mesh(new THREE.PlaneGeometry(3.5,4.2),std(0xffffff,{map:rug,roughness:1}));rg.rotation.x=-Math.PI/2;rg.position.set(-.25,.012,-1.25);rg.receiveShadow=true;s.add(rg);
 // TV on a low cabinet against the back wall
 const tx=-.25,tz=-3.15;soft(s,2.1,.58,.6,W1,tx,.37,tz,.04);for(const k of [-1,1]){for(const j of [-.9,.9])cyl(s,.035,.05,.1,W2,tx+j,.05,tz+k*.22,10);}for(const j of [-.69,0,.69]){box(s,.62,.42,.03,W2,tx+j,.37,tz+.31);ball(s,.025,brass,tx+j,.42,tz+.34);}
 soft(s,1.38,1.0,.56,W2,tx,1.17,tz,.09);soft(s,1.04,.78,.06,black,tx-.12,1.18,tz+.28,.12);
 const cv=document.createElement('canvas');cv.width=320;cv.height=240;const tvx=cv.getContext('2d');const tvT=new THREE.CanvasTexture(cv);tvT.colorSpace=THREE.SRGBColorSpace;
 const drawTV=(t)=>{const g=tvx;const k=g.createRadialGradient(160,120,20,160,120,210);k.addColorStop(0,'#d6f0f2');k.addColorStop(1,'#3d5f6c');g.fillStyle=k;g.fillRect(0,0,320,240);
  // an old film: a lonely road, a figure walking
  g.fillStyle='#27414c';g.beginPath();g.moveTo(0,170);g.quadraticCurveTo(90,132,180,166);g.quadraticCurveTo(260,190,320,150);g.lineTo(320,240);g.lineTo(0,240);g.fill();g.fillStyle='#7fa3ac';g.beginPath();g.moveTo(150,164);g.lineTo(172,164);g.lineTo(250,240);g.lineTo(70,240);g.fill();
  g.fillStyle='#eafcff';g.beginPath();g.arc(248,60,24,0,7);g.fill();const mx=150+Math.sin(t*.35)*34;g.fillStyle='#0d1c22';g.beginPath();g.arc(mx,152,9,0,7);g.fill();g.fillRect(mx-7,160,14,30);const st=Math.sin(t*5)*5;g.fillRect(mx-7,188,5,18+st);g.fillRect(mx+2,188,5,18-st);
  let q=Math.floor(t*14)*977+13;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<650;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.28)':'rgba(0,0,0,.25)';g.fillRect(r()*320,r()*240,2,2);}g.fillStyle='rgba(0,20,28,.16)';for(let y=(t*30)%6;y<240;y+=6)g.fillRect(0,y,320,2);tvT.needsUpdate=true;};
 drawTV(1.2);
 {const pg=new THREE.PlaneGeometry(.9,.66,16,12),p=pg.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/.45,v=p.getY(i)/.33;p.setZ(i,.035*(1-u*u*.6-v*v*.6));}const m=new THREE.Mesh(pg,new THREE.MeshBasicMaterial({map:tvT,fog:false}));m.position.set(tx-.12,1.18,tz+.315);s.add(m);}
 for(const y of [1.45,1.27]){const k=cyl(s,.055,.055,.05,brass,tx+.55,y,tz+.3,18);k.rotation.x=Math.PI/2;}for(let i=0;i<7;i++)box(s,.17,.018,.02,black,tx+.55,.9+i*.034,tz+.29);
 for(const k of [-1,1])bar(s,V(tx,1.68,tz),V(tx+k*.42,2.18,tz-.06),.008,brass);ball(s,.05,black,tx,1.69,tz);
 glow(s,0x7fd4e8,tx-.12,1.18,tz+.55,2.1,1.6,.28);
 const tvL=new THREE.SpotLight(0x8fd8ee,18,8,1.15,.9,1.4);tvL.position.set(tx-.12,1.2,tz+.45);tvL.target.position.set(tx,.7,tz+3);s.add(tvL,tvL.target);
 // sofa facing the TV
 const velvet=std(0x6e2630,{roughness:1}),velvet2=std(0x7c2e38,{roughness:1}),sx=-.25,sz=-.35;
 soft(s,2.5,.3,.95,velvet,sx,.31,sz,.07);for(const k of [-1,0,1])soft(s,.7,.2,.78,velvet2,sx+k*.71,.52,sz-.07,.09);
 soft(s,2.5,.74,.26,velvet,sx,.82,sz+.43,.12,{rx:.1});for(const k of [-1,0,1])soft(s,.69,.5,.17,velvet2,sx+k*.71,.86,sz+.27,.08,{rx:.1});
 for(const k of [-1,1]){soft(s,.26,.44,1.0,velvet,sx+k*1.3,.52,sz,.11);cyl(s,.14,.14,1.02,velvet2,sx+k*1.31,.75,sz,20).rotation.x=Math.PI/2;for(const j of [-.36,.36])cyl(s,.045,.03,.16,W2,sx+k*1.2,.08,sz+j,10);}
 soft(s,.42,.36,.14,std(0xb08a46),sx-.84,.82,sz+.1,.07,{rz:.2,rx:-.12});soft(s,.4,.34,.13,std(0x2f4f4a),sx+.86,.8,sz+.1,.07,{rz:-.16,rx:-.12});
 // armchair
 {const a=new THREE.Group();a.position.set(1.95,0,-1.65);a.rotation.y=1.0;s.add(a);const m=std(0x34503f,{roughness:1});soft(a,.95,.3,.85,m,0,.31,0,.08);soft(a,.66,.18,.7,m,0,.52,-.04,.08);soft(a,.9,.85,.22,m,0,.92,.38,.11,{rx:.12});for(const k of [-1,1]){soft(a,.2,.4,.86,m,k*.45,.55,0,.09);for(const j of [-.3,.3])cyl(a,.04,.028,.16,W2,k*.38,.08,j,10);}}
 // coffee table
 soft(s,1.3,.07,.6,W1,-.25,.46,-1.55,.025);for(const i of [-.55,.55])for(const j of [-.22,.22])cyl(s,.035,.025,.43,W2,-.25+i,.22,-1.55+j,10);
 const china=std(0xd8cfb8,{roughness:.35});for(const [x,z] of [[-.62,-1.48],[-.38,-1.68]]){cyl(s,.09,.09,.012,china,x,.5,z);cyl(s,.05,.038,.075,china,x,.545,z);}
 ball(s,.12,brass,.1,.61,-1.55,[1,.85,1]);cyl(s,.05,.07,.04,brass,.1,.515,-1.55);cyl(s,.012,.03,.07,brass,.1,.73,-1.55);bar(s,V(.19,.59,-1.55),V(.31,.7,-1.55),.025,brass,.012);box(s,.34,.045,.26,std(0x3a4a62),.26,.52,-1.4,{ry:.4});
 // fireplace on the left wall
 const stone=std(0xffffff,{map:tex(256,256,(g)=>{g.fillStyle='#4b4742';g.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let c=-1;c<4;c++){g.fillStyle=`hsl(30,8%,${rnd(30,52)}%)`;g.fillRect(c*72+(r%2)*36+2,r*32+2,68,28);}speckle(g,256,256,500,['#000','#bbb'],1,5,.3);},1,1)});
 const fx=-RW/2+.22,fz=-1.5;box(s,.44,1.35,.42,stone,fx,.67,fz-.75);box(s,.44,1.35,.42,stone,fx,.67,fz+.75);box(s,.44,.4,1.92,stone,fx,1.35,fz);box(s,.6,.1,2.2,W1,fx+.05,1.6,fz);box(s,.4,RH-1.65,1.5,stone,fx-.03,(RH+1.65)/2,fz);box(s,.05,1.15,1.1,black,-RW/2+.03,.57,fz);box(s,.75,.08,2.0,stone,fx+.14,.04,fz);
 for(const [z,a] of [[-.18,.35],[.16,-.3]])bar(s,V(fx+.02,.16,fz+z-a),V(fx+.06,.2,fz+z+a),.075,std(0x241208));
 for(const [dz,h,c] of [[0,.55,0xff6a14],[-.22,.36,0xff8a1c],[.21,.42,0xff8a1c],[.04,.3,0xffd45a]]){const g=new THREE.ConeGeometry(h*.22,h,9);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,fog:false}));m.position.set(fx+.07+(c===0xffd45a?.08:0),.2,fz+dz);s.add(m);}
 glow(s,0xff7a22,fx+.3,.45,fz,1.7,1.3,.55);const fire=new THREE.PointLight(0xff7a2a,22,8,1.5);fire.position.set(fx+.6,.62,fz);fire.castShadow=true;fire.shadow.mapSize.set(1024,1024);fire.shadow.bias=-.002;fire.shadow.normalBias=.04;s.add(fire);
 for(const [z,h] of [[-.8,.3],[-.62,.22],[.78,.34]]){cyl(s,.05,.07,.04,brass,fx+.1,1.67,fz+z);cyl(s,.028,.028,h,china,fx+.1,1.69+h/2,fz+z,10);ball(s,.022,new THREE.MeshBasicMaterial({color:0xffd27a}),fx+.1,1.73+h,fz+z,[1,1.8,1]);glow(s,0xffa040,fx+.14,1.74+h,fz+z,.3,.3,.65);}
 picture(s,-RW/2+.22,2.35,fz,.95,.72,Math.PI/2,1);
 // bookshelf in the back right corner
 const bx=2.25,bz=-3.38;box(s,1.4,2.6,.06,W2,bx,1.3,bz-.17);for(const k of [-.7,.7])box(s,.08,2.6,.4,W1,bx+k,1.3,bz);for(const y of [.06,.68,1.3,1.92,2.58]){box(s,1.4,.07,.4,W1,bx,y,bz);if(y<2.5){let x=bx-.64;while(x<bx+.6){const w=rnd(.045,.1),h=rnd(.34,.52);if(rnd()<.9)box(s,w,h,rnd(.22,.3),std([0x5a2a22,0x2c4038,0x3a3550,0x6a5230,0x1f2c3c,0x73604a][Math.floor(rnd(0,6))]),x+w/2,y+.035+h/2,bz+.02,{rz:rnd()<.08?.16:0});x+=w+.006;}}}
 // back wall: window left of the TV, clock and frames
 nightWindow(s,-2.25,1.85,-RD/2+.02,.95,1.65,0,0x5a1f26,{dir:'back',x:-4.4});
 picture(s,1.05,2.35,-RD/2+.02,.55,.68,0,0);
 {const c=std(0xd9ceb0,{emissive:0xd9ceb0,emissiveIntensity:.14});const f=cyl(s,.25,.25,.07,W1,-.25,2.62,-RD/2+.05,32);f.rotation.x=Math.PI/2;const d=new THREE.Mesh(new THREE.CircleGeometry(.2,32),c);d.position.set(-.25,2.62,-RD/2+.1);s.add(d);box(s,.016,.15,.01,black,-.25,2.68,-RD/2+.11);box(s,.11,.016,.01,black,-.2,2.62,-RD/2+.11);}
 // front wall
 nightWindow(s,-1.4,1.85,RD/2-.02,1.0,1.65,Math.PI,0x5a1f26,{dir:'front',x:-4.8});picture(s,.5,2.05,RD/2-.02,.9,.7,Math.PI,2);picture(s,1.75,2.15,RD/2-.02,.55,.7,Math.PI,1);
 box(s,1.5,.85,.45,W1,.8,.43,RD/2-.28);for(const x of [.42,1.18]){box(s,.65,.65,.03,W2,x,.43,RD/2-.52);ball(s,.022,brass,x,.5,RD/2-.55);}
 // floor lamp beside the sofa
 const lx=-2.15,lz=-.15;cyl(s,.2,.24,.05,brass,lx,.03,lz);cyl(s,.022,.022,1.5,brass,lx,.78,lz,10);
 const shade=new THREE.MeshStandardMaterial({color:0xc9975a,emissive:0xd98a3a,emissiveIntensity:.75,side:THREE.DoubleSide,roughness:1});cyl(s,.18,.34,.38,shade,lx,1.66,lz,24,true);glow(s,0xffa850,lx,1.62,lz,1.5,1.3,.34);
 const lamp=new THREE.PointLight(0xffa956,13,7,1.5);lamp.position.set(lx,1.5,lz);s.add(lamp);
 s.add(new THREE.HemisphereLight(0x8aa0c0,0x2e1c10,1.05));
 for(let i=0;i<70;i++)glow(s,0xffd8a0,rnd(-2.6,2.2),rnd(.5,2.8),rnd(-2.8,2.2),.014,.014,rnd(.2,.55));
 const blocks=[[tx-1.15,tx+1.15,-3.6,tz+.4],[sx-1.55,sx+1.55,sz-.55,sz+.62],[-.95,.45,-1.9,-1.2],[1.4,2.5,-2.2,-1.1],[-3.2,-2.4,-2.65,-.35],[1.45,3.1,-3.6,-3.1],[0,1.6,3.05,3.6],[lx-.22,lx+.22,lz-.22,lz+.22]];
 return {blocks,drawTV,tvLight:tvL};}

export function buildKitchen(s){
 const plaster=tex(512,512,(g)=>{g.fillStyle='#8a7a58';g.fillRect(0,0,512,512);speckle(g,512,512,900,['#4a3a20','#c8b890','#2a2010'],3,30,.22);for(let i=0;i<26;i++){const x=rnd(0,512),y=rnd(0,300),q=g.createLinearGradient(0,y,0,y+220);q.addColorStop(0,'rgba(35,22,6,.35)');q.addColorStop(1,'rgba(35,22,6,0)');g.fillStyle=q;g.fillRect(x,y,rnd(3,16),220);}},2,1);
 const checker=tex(512,512,(g)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#23211d':'#a49a80';g.fillRect(i*64,j*64,64,64);}speckle(g,512,512,800,['#000','#d8cfb0','#4a3a20'],2,16,.22);g.strokeStyle='rgba(10,8,4,.5)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,512);g.moveTo(0,i*64);g.lineTo(512,i*64);g.stroke();}},1.6,1.8);
 const tiles=(rx)=>std(0xffffff,{map:tex(256,256,(g)=>{g.fillStyle='#2c332c';g.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let c=-1;c<5;c++){g.fillStyle=`hsl(135,14%,${rnd(36,48)}%)`;g.fillRect(c*64+(r%2)*32+2,r*32+2,60,28);}speckle(g,256,256,200,['#000','#cfd8c0'],1,8,.25);},rx,1),roughness:.4});
 const W1=std(0xffffff,{map:wood('#5a3c22',4,1,1),roughness:.65}),W2=std(0xffffff,{map:wood('#38240f',3,1,1)}),paint=std(0xffffff,{map:wood('#44584c',3,1,1),roughness:.7}),paint2=std(0xffffff,{map:wood('#374a40',2,1,1),roughness:.7}),brass=std(0x8a6f34,{metalness:.7,roughness:.35}),iron=std(0x16171a,{metalness:.65,roughness:.45}),steel=std(0x8a918c,{metalness:.75,roughness:.35}),copper=std(0x9a5230,{metalness:.7,roughness:.35}),china=std(0xd8cfb8,{roughness:.35}),black=std(0x060505);
 shell(s,-1,std(0xffffff,{map:plaster}),std(0xffffff,{map:checker,roughness:.55}),std(0xffffff,{map:wood('#2a1b10',6,3,2)}),W2);
 box(s,RW,1.55,.03,tiles(6),0,.78,-RD/2+.015);box(s,.03,1.55,RD,tiles(7),RW/2-.015,.78,0);
 // counters: back wall and right wall
 const bz=-RD/2+.36;
 function cabinet(x,z,w,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;s.add(g);box(g,w,.8,.62,paint,0,.46,0);box(g,w,.08,.54,black,0,.04,-.03);const n=Math.max(1,Math.round(w/.6));for(let i=0;i<n;i++){const dx=-w/2+w/n*(i+.5);box(g,w/n-.07,.46,.03,paint2,dx,.37,.32);box(g,w/n-.07,.15,.03,paint2,dx,.73,.32);ball(g,.025,brass,dx,.73,.355);ball(g,.025,brass,dx+w/n*.28,.46,.355);}box(g,w+.04,.07,.68,W1,0,.9,.01);}
 cabinet(-2.35,bz,1.6,0);cabinet(.72,bz,1.5,0);cabinet(2.84,-1.9,2.1,-Math.PI/2);cabinet(2.35,bz,1.7,0);
 // sink under the window
 box(s,.8,.05,.46,steel,.72,.945,bz);box(s,.62,.02,.34,iron,.72,.975,bz);cyl(s,.022,.022,.3,brass,.72,1.1,bz-.23,10);bar(s,V(.72,1.25,bz-.23),V(.72,1.22,bz-.02),.02,brass);
 nightWindow(s,.72,1.95,-RD/2+.04,1.15,1.15,0,null,{dir:'back',x:4.4});
 // old cast-iron stove with hood
 const ox=-.82;soft(s,1.36,.92,.66,iron,ox,.5,bz,.05);box(s,1.42,.06,.72,iron,ox,.98,bz);for(const k of [-.55,.55])cyl(s,.04,.03,.1,iron,ox+k,.05,bz+.2,10);
 for(const k of [-.33,.33]){box(s,.52,.4,.04,black,ox+k,.46,bz+.34);box(s,.36,.04,.05,brass,ox+k,.72,bz+.37);}box(s,.3,.13,.02,new THREE.MeshBasicMaterial({color:0xff7a22,fog:false}),ox-.33,.4,bz+.37);for(let i=-2;i<=2;i++)box(s,.022,.15,.03,iron,ox-.33+i*.06,.4,bz+.385);glow(s,0xff7020,ox-.33,.4,bz+.55,.9,.6,.55);
 for(const [x,z] of [[-.38,-.12],[.38,-.12],[-.38,.16],[.38,.16]]){const t=new THREE.Mesh(new THREE.TorusGeometry(.13,.018,8,24),black);t.rotation.x=Math.PI/2;t.position.set(ox+x,1.02,bz+z);s.add(t);}
 cyl(s,.19,.17,.24,copper,ox-.36,1.15,bz-.05);cyl(s,.2,.2,.03,copper,ox-.36,1.28,bz-.05);ball(s,.035,iron,ox-.36,1.32,bz-.05);ball(s,.15,steel,ox+.38,1.14,bz+.02,[1,.82,1]);bar(s,V(ox+.48,1.14,bz+.02),V(ox+.64,1.28,bz+.02),.028,steel,.014);
 for(let i=0;i<16;i++)glow(s,0xdfe6e0,ox-.36+rnd(-.1,.1),1.38+i*.045,bz-.05+rnd(-.05,.05),.16+i*.012,.16+i*.012,.05,false);
 box(s,1.5,.16,.6,iron,ox,2.28,bz);box(s,.55,RH-2.36,.34,iron,ox,(RH+2.36)/2,bz-.12);
 // rail with hanging pans
 bar(s,V(ox-.62,2.12,bz+.24),V(ox+.62,2.12,bz+.24),.016,brass);
 [[-.45,.15,copper],[-.08,.19,iron],[.3,.13,copper],[.55,.1,steel]].forEach(([x,r,m])=>{bar(s,V(ox+x,2.12,bz+.24),V(ox+x,1.96,bz+.24),.014,m);const p=cyl(s,r,r*.85,.05,m,ox+x,1.96-r,bz+.24,24);p.rotation.x=Math.PI/2;});
 // shelves with jars and plates
 function shelf(x,y,w){box(s,w,.05,.3,W1,x,y,-RD/2+.18);for(const k of [-1,1])box(s,.04,.16,.22,W2,x+k*(w/2-.1),y-.1,-RD/2+.15);let a=x-w/2+.14;while(a<x+w/2-.1){const r=rnd(.06,.1),h=rnd(.14,.3);const m=std([0x7a5a30,0x5a6a52,0x8a3a2a,0xc0b496,0x39505a][Math.floor(rnd(0,5))],{roughness:.35});cyl(s,r,r,h,m,a,y+.025+h/2,-RD/2+.18);cyl(s,r*.7,r*.7,.035,W2,a,y+.045+h,-RD/2+.18);a+=r*2+rnd(.03,.1);}}
 shelf(-2.35,1.75,1.4);shelf(-2.35,2.32,1.4);shelf(2.25,1.75,1.5);shelf(2.25,2.32,1.5);
 for(let i=0;i<6;i++){const p=cyl(s,.15,.15,.025,china,RW/2-.1,1.82,-2.75+i*.34,28);p.rotation.z=Math.PI/2-.2;}box(s,.24,.05,2.15,W1,RW/2-.14,1.63,-1.9);
 cyl(s,.13,.1,.2,std(0x7a4a2a),2.82,1.04,-2.35);for(let i=0;i<5;i++)bar(s,V(2.82,1.1,-2.35),V(2.82+rnd(-.14,.14),1.45,-2.35+rnd(-.14,.14)),.014,W1);box(s,.42,.04,.3,W1,2.8,.955,-1.45,{ry:.2});ball(s,.13,std(0x9a6a32),2.8,1.03,-1.45,[1.35,.62,.85]);
 // vintage fridge on the right wall
 const enamel=std(0xaeb6a4,{roughness:.35,metalness:.2});soft(s,.7,1.95,.82,enamel,RW/2-.4,1.02,.05,.17);box(s,.02,.03,.8,iron,RW/2-.755,1.35,.05);for(const y of [1.62,1.05])soft(s,.05,.34,.05,steel,RW/2-.78,y,.34,.02);
 // table, chairs, things on it
 const tx=-.2,tz=.35;soft(s,1.7,.08,1.05,W1,tx,.79,tz,.025);box(s,1.5,.1,.86,W2,tx,.71,tz);for(const i of [-.72,.72])for(const j of [-.4,.4])cyl(s,.05,.035,.76,W2,tx+i,.38,tz+j,12);
 function chair(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;s.add(g);box(g,.46,.06,.46,W1,0,.47,0);for(const i of [-.19,.19])for(const j of [-.19,.19])cyl(g,.025,.02,.46,W2,i,.23,j,8);for(const i of [-.2,.2])box(g,.045,.66,.045,W2,i,.82,.21);for(const y of [.86,1.1])box(g,.42,.09,.035,W1,0,y,.21);for(const i of [-.07,.07])box(g,.035,.24,.025,W2,i,.98,.21);}
 chair(tx-.42,tz-.78,Math.PI);chair(tx+.42,tz-.78,Math.PI);chair(tx-.42,tz+.8,0);chair(tx+.48,tz+.94,-.3);
 cyl(s,.2,.11,.09,china,tx-.2,.875,tz);for(const [x,z,c] of [[-.26,.02,0x8a2a1c],[-.13,-.05,0xa8741c],[-.17,.08,0x6a7a24],[-.23,-.07,0x8a2a1c]])ball(s,.07,std(c,{roughness:.5}),tx+x,.95,tz+z);
 for(const [x,z] of [[-.42,-.3],[.42,-.3],[-.42,.3]]){cyl(s,.14,.11,.018,china,tx+x,.84,tz+z,28);cyl(s,.04,.032,.1,china,tx+x+.2,.88,tz+z,14);}
 cyl(s,.06,.08,.03,brass,tx+.3,.845,tz+.03);cyl(s,.028,.028,.26,china,tx+.3,.99,tz+.03,10);ball(s,.022,new THREE.MeshBasicMaterial({color:0xffd27a}),tx+.3,1.15,tz+.03,[1,1.8,1]);glow(s,0xffa040,tx+.3,1.16,tz+.03,.45,.45,.75);
 // hanging lamp over the table
 bar(s,V(tx,RH,tz),V(tx,2.45,tz),.012,iron);cyl(s,.09,.38,.24,std(0x2c3a30,{metalness:.4,roughness:.5,side:THREE.DoubleSide}),tx,2.33,tz,28,true);ball(s,.075,new THREE.MeshBasicMaterial({color:0xffe0a8,fog:false}),tx,2.22,tz);glow(s,0xffb45c,tx,2.18,tz,1.1,.9,.6);
 const hang=new THREE.SpotLight(0xffbe74,30,8,1.15,.75,1.4);hang.position.set(tx,2.2,tz);hang.target.position.set(tx,0,tz);hang.castShadow=true;hang.shadow.mapSize.set(1024,1024);hang.shadow.bias=-.001;hang.shadow.normalBias=.03;s.add(hang,hang.target);
 const fillL=new THREE.PointLight(0xffb060,5,7,1.5);fillL.position.set(tx,2.0,tz);s.add(fillL);const stoveL=new THREE.PointLight(0xff7020,3,3,1.6);stoveL.position.set(ox-.3,.5,bz+.7);s.add(stoveL);const moonL=new THREE.PointLight(0x7fb0e0,5,5,1.5);moonL.position.set(.72,2,-2.8);s.add(moonL);
 // front wall: pantry dresser, window; left wall: coat of arms of pans
 nightWindow(s,-1.3,1.9,RD/2-.02,1.0,1.4,Math.PI,0x7a6a48,{dir:'front',x:4.8});
 box(s,1.5,.9,.5,paint,1.4,.45,RD/2-.28);box(s,1.5,1.35,.1,W2,1.4,1.65,RD/2-.08);for(const y of [1.35,1.8,2.25]){box(s,1.5,.05,.3,W1,1.4,y,RD/2-.2);for(let i=0;i<4;i++)cyl(s,.08,.065,.15,[china,copper,china,steel][(i+Math.floor(y*3))%4],.9+i*.34,y+.1,RD/2-.2);}for(const x of [1.02,1.78]){box(s,.64,.62,.03,paint2,x,.45,RD/2-.54);ball(s,.025,brass,x,.5,RD/2-.57);}
 picture(s,-RW/2+.02,2.0,-1.7,.75,.6,Math.PI/2,0);
 for(const [x,z,h] of [[-2.7,-2.5,.62],[-2.55,-1.95,.45]]){cyl(s,.24,.24,h,W1,x,h/2,z,18);for(const y of [.1,h-.1])cyl(s,.25,.25,.04,iron,x,y,z,18);}
 s.add(new THREE.HemisphereLight(0x7d90a0,0x20160a,.45));
 for(let i=0;i<60;i++)glow(s,0xffd8a0,rnd(-1.8,1.6),rnd(.9,2.6),rnd(-1.4,1.9),.013,.013,rnd(.2,.5));
 const blocks=[[-3.2,1.55,-3.6,-2.85],[1.45,3.2,-3.6,-2.85],[2.45,3.2,-3.0,-.8],[2.35,3.2,-.4,.55],[tx-.98,tx+.98,tz-1.0,tz+1.0],[tx+.2,tx+.8,tz+.8,tz+1.25],[.6,2.2,3.0,3.6],[-3.1,-2.25,-2.8,-1.65]];
 return {blocks};}
