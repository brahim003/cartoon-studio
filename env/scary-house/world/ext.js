import {THREE,mergeGeometries,R,rnd,V,tex,speckle,wood,lam,box,bar,glow,vignette,W,H} from '../lib.js';
export function buildExterior(s){
const trunks=[],doors=[];
s.add(new THREE.Mesh(new THREE.SphereGeometry(300,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,fog:false,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 p;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.55);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(p);float y=clamp(d.y,0.,1.);vec3 c=mix(vec3(.012,.062,.095),vec3(.10,.22,.31),smoothstep(0.,.22,y));c=mix(c,vec3(.006,.022,.042),smoothstep(.25,.75,y));
float g=pow(max(0.,dot(d,normalize(vec3(.05,.34,-1.)))),14.);c+=vec3(.12,.23,.30)*g;vec2 q=d.xy*vec2(6.,11.);float k=n(q)*.6+n(q*2.3)*.28+n(q*5.)*.12;c*=.78+.45*k;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})));
s.add(new THREE.HemisphereLight(0x5f9ac4,0x0b1210,1.15));
const moon=new THREE.DirectionalLight(0x8fc4ee,2.9);moon.position.set(-22,30,14);moon.castShadow=true;moon.shadow.mapSize.set(4096,4096);Object.assign(moon.shadow.camera,{left:-34,right:34,top:34,bottom:-34,far:100});moon.shadow.bias=-.0004;moon.shadow.normalBias=.04;s.add(moon);
const rim=new THREE.DirectionalLight(0x6fb0e0,1.35);rim.position.set(10,12,-20);s.add(rim);
const side=new THREE.DirectionalLight(0x5b93bd,.8);side.position.set(24,9,3);s.add(side);
const siding=tex(256,256,(g,w,h)=>{g.fillStyle='#35444a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=18){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,y,w,3);g.fillStyle='rgba(190,220,225,.12)';g.fillRect(0,y+3,w,2);}speckle(g,w,h,260,['#000','#6d8a80','#1a2022'],2,12,.35);},3,2);
const slate=tex(256,256,(g,w,h)=>{g.fillStyle='#222c34';g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let c=-1;c<16;c++){g.fillStyle=`hsl(205,16%,${rnd(9,22)}%)`;g.beginPath();g.roundRect(c*18+(r%2)*9,r*16,17,17,[0,0,8,8]);g.fill();}},3,2);
const wall=lam(0xffffff,{map:siding}),roof=lam(0xffffff,{map:slate}),trim=lam(0x56707a),dark=lam(0x151c20),iron=lam(0x1a2429,{roughness:.6,metalness:.4}),brick=lam(0x6a4a44,{map:tex(128,128,(g)=>{g.fillStyle='#b8a29c';g.fillRect(0,0,128,128);for(let r=0;r<10;r++)for(let c=-1;c<5;c++){g.fillStyle=`hsl(10,20%,${rnd(35,70)}%)`;g.fillRect(c*32+(r%2)*16,r*13,29,11);}},2,5)});
const house=new THREE.Group();s.add(house);
const poly=(pts,mat,x,y,z,depth=.2,ry=0)=>{const sh=new THREE.Shape(pts.map(q=>new THREE.Vector2(...q)));const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;house.add(m);return m;};
const frustum=(w,d,tw,td,h,mat,x,y,z)=>{const g=new THREE.BoxGeometry(w,h,d);const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*tw/w);p.setZ(i,p.getZ(i)*td/d);}g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;house.add(m);return m;};
// windows
const winTex=(c0,c1,curt)=>tex(128,256,(g)=>{const q=g.createRadialGradient(64,150,5,64,140,170);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(0,0,128,256);if(curt){g.fillStyle='rgba(120,45,10,.45)';for(const [x,k] of [[0,1],[128,-1]]){g.beginPath();g.moveTo(x,0);g.lineTo(x+k*54,0);g.quadraticCurveTo(x+k*40,90,x+k*14,150);g.lineTo(x+k*30,256);g.lineTo(x,256);g.fill();}}speckle(g,128,256,8,['#3a1600'],10,34,.12);});
const glass={warm:new THREE.MeshBasicMaterial({map:winTex('#fff0bd','#e0801f',1),fog:false}),pale:new THREE.MeshBasicMaterial({map:winTex('#e6fff0','#5e9a86'),fog:false}),amber:new THREE.MeshBasicMaterial({map:winTex('#ffc468','#7a3a10'),fog:false}),off:lam(0x0a141b,{roughness:.25,metalness:.5})};
function win(x,y,z,w,h,kind,arch=true,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;house.add(g);
 const shp=(ww,hh)=>{const q=new THREE.Shape();q.moveTo(-ww/2,0);q.lineTo(ww/2,0);q.lineTo(ww/2,hh-(arch?ww/2:0));if(arch)q.absarc(0,hh-ww/2,ww/2,0,Math.PI,false);else q.lineTo(-ww/2,hh);q.lineTo(-ww/2,0);return q;};
 const f=new THREE.Mesh(new THREE.ShapeGeometry(shp(w+.26,h+.14),20),trim);f.position.set(0,-.07,.03);g.add(f);
 const sg=new THREE.ShapeGeometry(shp(w,h),20),uv=sg.attributes.uv,p=sg.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);const gm=new THREE.Mesh(sg,glass[kind]);gm.position.z=.06;g.add(gm);
 box(g,.05,h-.04,.05,dark,0,h/2,.09);for(const k of [.36,.66])box(g,w,.05,.05,dark,0,h*k,.09);box(g,w+.4,.1,.22,trim,0,-.08,.1);box(g,w+.36,.09,.18,trim,0,h+.14,.08);
 if(kind!=='off'){const c=kind==='pale'?0x7fd8b8:0xff9330;glow(g,c,0,h*.5,.35,w*3,h*1.8,kind==='warm'?.34:.2);}}
// body
box(house,12.6,1.3,16.6,dark,0,.5,-4);
for(const x of [-5.9,5.9])box(house,.2,7.4,16,wall,x,4.9,-4);box(house,12,7.4,.2,wall,0,4.9,-11.9);
for(const k of [-1,1])box(house,5.05,7.4,.1,wall,k*3.475,4.9,3.97);box(house,1.9,4.5,.1,wall,0,6.35,3.97);
for(const y of [4.95,8.55]){for(const z of [4.12,-12.12])box(house,12.5,.24,.25,trim,0,y,z);for(const x of [-6.12,6.12])box(house,.25,.24,16.5,trim,x,y,-4);}
for(let x=-5.9;x<=5.9;x+=.42)box(house,.12,.3,.2,trim,x,8.3,4.12);
for(const x of [-6,-2.1,2.1,6])box(house,.22,7.4,.22,trim,x,4.9,4.02);
// ground floor windows + door
for(const x of [-4.8,-3.15,-1.75,1.75,3.15,4.8])win(x,1.45,4,.82,2.75,x<-4?'amber':'warm');
// upper windows
[[-4.7,'amber'],[-3.1,'off'],[-1.15,'pale'],[.85,'pale'],[2.9,'amber'],[4.8,'off']].forEach(([x,k])=>win(x,5.75,4,.72,1.95,k,false));
for(const [z,k] of [[-9.6,'off'],[-6.4,'amber'],[-3.2,'off'],[0,'off'],[2.4,'amber']]){win(-6,5.75,z,.72,1.95,k,false,-Math.PI/2);win(-6,1.6,z,.8,2.5,z>1?'amber':'off',true,-Math.PI/2);win(6,5.75,z,.72,1.95,z<-5?'pale':'off',false,Math.PI/2);if(z<-4)win(6,1.6,z,.8,2.5,'off',true,Math.PI/2);}
for(const [x,k] of [[-4.4,'amber'],[-1.6,'amber'],[1.6,'off'],[4.4,'pale']]){win(x,5.75,-12,.72,1.95,k,false,Math.PI);if(Math.abs(x)>2)win(x,1.6,-12,.8,2.5,'off',true,Math.PI);}
for(const x of [-6,-2.1,2.1,6])box(house,.22,7.4,.22,trim,x,4.9,-12.02);
box(house,1.5,2.9,.12,dark,0,2.75,-12.05);box(house,1.8,.16,.3,trim,0,4.3,-12.1);for(let i=0;i<7;i++)box(house,2,.19,.4,trim,0,1.22-i*.19,-12.4-i*.38);
// front doors (hinged, opened by the app)
for(const k of [-1,1]){const h=new THREE.Group();h.position.set(k*.95,1.32,3.97);house.add(h);const leafM=lam(0x2a1c16,{map:wood('#5a3a24',3,1,1)});box(h,.94,2.8,.09,leafM,-k*.47,1.4,0);for(const y of [.65,1.65,2.35])box(h,.62,y>2?.4:.75,.13,leafM,-k*.47,y,0);const kn=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),iron);kn.position.set(-k*.82,1.25,.1);h.add(kn);doors.push({h,k});}
for(const k of [-1,1])box(house,.16,3,.22,trim,k*1.03,2.8,4.03);box(house,2.3,.18,.26,trim,0,4.28,4.04);
// porch: deck, thin posts, lace arches, roof, balcony rail
box(house,15,.28,2.7,trim,0,1.18,5.25);box(house,15,.9,2.5,dark,0,.6,5.2);box(house,1.7,.28,11,trim,-6.75,1.18,-1.4);
box(house,15.1,.2,2.9,roof,0,4.66,5.3);box(house,15.2,.2,.14,trim,0,4.5,6.74);box(house,2,.2,11.4,roof,-6.75,4.66,-1.3);
const posts=[-7.35,-5.5,-3.7,-1.25,1.25,3.7,5.5,7.35];
for(const x of posts){for(const dx of [-.11,.11])bar(house,V(x+dx,1.3,6.55),V(x+dx,4.45,6.55),.05,trim);box(house,.42,.22,.22,trim,x,1.43,6.55);}
for(let i=0;i<posts.length-1;i++){const a=posts[i]+.11,b=posts[i+1]-.11,c=(a+b)/2,hw=(b-a)/2;
 for(const [rr,yy] of [[0,0],[.14,.1]]){const cur=new THREE.CatmullRomCurve3([...Array(13)].map((_,k)=>{const t=Math.PI*k/12;return V(c-Math.cos(t)*(hw-rr),3.45-yy+Math.sin(t)*(.88-rr*.6),6.55);}));house.add(new THREE.Mesh(new THREE.TubeGeometry(cur,24,.035,6),trim));}
 for(let k=1;k<12;k++){const x=a+(b-a)*k/12,t=Math.acos(Math.max(-1,Math.min(1,(c-x)/hw)));bar(house,V(x,3.45+Math.sin(t)*.88,6.55),V(x,4.45,6.55),.016,trim);}}
function rail(a,b,h=.8,step=.2){const L=a.distanceTo(b),n=Math.floor(L/step);for(let i=0;i<=n;i++){const q=a.clone().lerp(b,i/n);bar(house,q,q.clone().add(V(0,h,0)),.025,iron,.025,5);}const up=V(0,h,0);bar(house,a.clone().add(up),b.clone().add(up),.06,iron);bar(house,a.clone().add(V(0,.12,0)),b.clone().add(V(0,.12,0)),.035,iron);}
rail(V(-7.5,4.76,6.65),V(7.5,4.76,6.65));rail(V(-7.6,4.76,-6.9),V(-7.6,4.76,6.65));
rail(V(-7.4,1.32,6.62),V(-1.25,1.32,6.62));rail(V(1.25,1.32,6.62),V(7.4,1.32,6.62));rail(V(7.4,1.32,4.1),V(7.4,1.32,6.62));rail(V(-7.55,1.32,-6.9),V(-7.55,1.32,6.62));
// entry stairs
for(let i=0;i<7;i++)box(house,2.4,.19,.42,trim,0,1.22-i*.19,6.75+i*.4);
for(const x of [-1.25,1.25]){rail(V(x,1.25,6.65),V(x,.1,9.1),.75,.28);}
// mansard roof, center gable, cresting
frustum(12.8,16.8,9.6,13.6,2.1,roof,0,8.65,-4);box(house,9.9,.2,13.9,trim,0,10.78,-4);
rail(V(-4.8,10.86,2.85),V(4.8,10.86,2.85),.5,.24);rail(V(-4.8,10.86,-10.85),V(-4.8,10.86,2.85),.5,.24);rail(V(4.8,10.86,-10.85),V(4.8,10.86,2.85),.5,.24);rail(V(-4.8,10.86,-10.85),V(4.8,10.86,-10.85),.5,.24);
box(house,3.5,3.1,1.6,wall,-.2,10.1,3.5);
frustum(4.3,1.5,.02,1.5,2.1,roof,-.2,11.65,3.7);frustum(3.5,.06,.02,.06,1.68,wall,-.2,11.68,4.46);
for(const k of [-1,1]){bar(house,V(-.2+k*2.2,11.65,4.47),V(-.2,13.82,4.47),.09,trim);}
win(-.2,11.85,4.52,.55,.95,'off');win(-.78,9.3,4.32,.65,1.75,'pale');win(.55,9.3,4.32,.65,1.75,'off');
for(const x of [-4.4,3.9]){box(house,1.3,1.5,.9,wall,x,9.6,3.75);frustum(1.7,1.1,.02,1.1,.85,roof,x,10.35,3.78);win(x,9.1,4.22,.5,1.05,'off');}
const spike=(x,y,z,h)=>{bar(house,V(x,y,z),V(x,y+h,z),.06,iron,.008);const b=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),iron);b.position.set(x,y+h*.45,z);house.add(b);};
spike(-.2,13.75,4.45,1.3);for(const x of [-4.4,3.9])spike(x,11.15,4.3,.7);for(const x of [-4.8,4.8])spike(x,10.8,2.85,1.1);
for(const [x,z,h] of [[-3.35,.8,5.6],[3.2,.2,4.4]]){box(house,1.15,h,1.0,brick,x,10+h/2,z);box(house,1.45,.32,1.3,brick,x,10+h-.35,z);box(house,1.35,.22,1.2,dark,x,10+h+.1,z);for(const dx of [-.28,.28])bar(house,V(x+dx,10+h,z),V(x+dx,10+h+.55,z),.17,dark,.13);}
// side wing right
box(house,2.4,3.7,5.4,wall,7.2,3.1,-1.6);frustum(2.9,5.9,.4,3.4,1.7,roof,7.2,4.95,-1.6);win(7.45,1.6,1.12,.75,2.3,'amber');
// porch light spill
for(const x of [-3,0,3]){const l=new THREE.PointLight(0xff8c2e,16,9,1.7);l.position.set(x,2.9,5.3);s.add(l);}

// ground
const hsh=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v);};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return (hsh(i,j)*(1-a)+hsh(i+1,j)*a)*(1-b)+(hsh(i,j+1)*(1-a)+hsh(i+1,j+1)*a)*b;};
const gy=(x,z)=>{const d=Math.max(0,Math.hypot(x*.8,(z+4)*.85)-11);return -Math.min(2.1,d*.13)+(noise(x/3,z/3)-.5)*.5*Math.min(1,d/4);};
{const g=new THREE.PlaneGeometry(200,200,200,200);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,gy(p.getX(i),p.getZ(i)));g.computeVertexNormals();
const m=new THREE.Mesh(g,lam(0xffffff,{map:tex(512,512,(q,w,h)=>{q.fillStyle='#14201d';q.fillRect(0,0,w,h);speckle(q,w,h,2600,['#000','#2c4237','#3a3326','#0a0f0d'],1,9,.8);},26,26)}));m.receiveShadow=true;s.add(m);}
function scatter(geo,color,n,place){const m=new THREE.InstancedMesh(geo,lam(0xffffff,{side:THREE.DoubleSide}),n),o=new THREE.Object3D();for(let k=0;k<n;k++){const [x,z,sc,tx,tz]=place();o.position.set(x,gy(x,z)-.03,z);o.scale.setScalar(sc);o.rotation.set(tx,rnd(0,6.3),tz,'YXZ');o.updateMatrix();m.setMatrixAt(k,o.matrix);m.setColorAt(k,new THREE.Color(color[Math.floor(rnd(0,color.length))]));}m.receiveShadow=true;s.add(m);}
const blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.03,0,0,.03,0,0,.012,.34,.05,-.03,0,0,.012,.34,.05,-.012,.34,.05,-.012,.34,.05,.012,.34,.05,0,.62,.22],3));blade.computeVertexNormals();
scatter(blade,[0x1f3a30,0x2d4a38,0x16271f,0x45553a,0x334f4a],36000,()=>{let x,z;do{x=rnd(-26,26);z=rnd(-32,34);}while((Math.abs(x)<8.8&&z<7&&z>-13)||(Math.abs(x)<1.9&&z<17&&z>-17));return [x,z,rnd(.35,1.1),rnd(-.5,.5),rnd(-.5,.5)];});
const leaf=new THREE.CircleGeometry(.16,5);leaf.scale(.55,1.4,1);leaf.translate(0,.2,0);
const clumps=[...Array(80)].map(()=>{const f=rnd()<.55;const a=rnd(0,6.3),r=rnd(13,26);return [Math.cos(a)*r,-4+Math.sin(a)*r,rnd(.4,1)];});
let ci=0;scatter(leaf,[0x17322b,0x23453a,0x2c5044,0x101f1a],5200,()=>{const c=clumps[ci++%clumps.length];return [c[0]+rnd(-.8,.8)*c[2],c[1]+rnd(-.8,.8)*c[2],rnd(.6,1.5)*c[2],rnd(-1.1,1.1),rnd(-1.1,1.1)];});
scatter(new THREE.DodecahedronGeometry(.3,0),[0x253339,0x1b252a],220,()=>[(rnd()<.5?-1:1)*rnd(2.5,22),rnd(8,30),rnd(.25,1.1),rnd(-1,1),rnd(-1,1)]);
// dead trees
const bark=lam(0x0d1114,{roughness:1});
function limb(out,a,dir,len,r,depth){const pts=[a.clone()];let p=a.clone(),d=dir.clone().normalize();const seg=4;for(let i=0;i<seg;i++){d.add(V(rnd(-.32,.32),rnd(-.2,.28),rnd(-.25,.25))).normalize();p=p.clone().addScaledVector(d,len/seg);pts.push(p);}
 for(let i=0;i<seg;i++){const r0=r*(1-.45*i/seg),r1=r*(1-.45*(i+1)/seg),v=pts[i+1].clone().sub(pts[i]),g=new THREE.CylinderGeometry(r1,r0,v.length()*1.06,r>.15?9:5,1,true);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize()));g.translate(...pts[i].clone().addScaledVector(v,.5).toArray());out.push(g);}
 if(depth>0)for(let k=0;k<3;k++){const i=1+Math.floor(rnd(0,seg)),nd=d.clone().multiplyScalar(.5).add(V(rnd(-1,1),rnd(-.35,.9),rnd(-.5,.5))).normalize();limb(out,pts[Math.min(i,seg)],nd,len*rnd(.52,.72),r*(1-.45*i/seg)*.58,depth-1);}return pts;}
const finish=(list)=>{const m=new THREE.Mesh(mergeGeometries(list),bark);m.castShadow=true;s.add(m);};
function tree(x,z,h,r,lean,depth){const o=[];let a=V(x,gy(x,z)-.4,z);const pts=limb(o,a,V(lean,1,0),h,r,depth);limb(o,pts[2],V(-lean*2-.5,.55,0),h*.5,r*.4,depth-1);limb(o,pts[3],V(lean*3+.5,.5,.1),h*.5,r*.36,depth-1);
 for(let k=0;k<5;k++){const an=k*1.26+rnd();limb(o,a.clone().add(V(0,.7,0)),V(Math.cos(an),-.38,Math.sin(an)),r*4.2,r*.42,0);}finish(o);}
// forest all around
function tree(x,z,h,r,lean,depth){const o=[];let a=V(x,gy(x,z)-.4,z);const pts=limb(o,a,V(lean,1,0),h,r,depth);limb(o,pts[2],V(-lean*2-.5,.55,0),h*.5,r*.4,depth-1);limb(o,pts[3],V(lean*3+.5,.5,.1),h*.5,r*.36,depth-1);
 for(let k=0;k<5;k++){const an=k*1.26+rnd();limb(o,a.clone().add(V(0,.7,0)),V(Math.cos(an),-.38,Math.sin(an)),r*4.2,r*.42,0);}finish(o);trunks.push([x,z,r*1.3]);}
const cp=V(-16,1.6,36.5),fw=V(0,0,0).sub(cp).setY(0).normalize(),rt=V(-fw.z,0,fw.x);
const at=(d,side)=>{const q=cp.clone().addScaledVector(fw,d).addScaledVector(rt,side);return [q.x,q.z];};
tree(...at(24,-6.4),19,.5,.04,3);tree(...at(25,7),18,.42,-.05,3);
for(const [x,z,h,r] of [[-14,6,16,.38],[15,9,17,.4],[-13,-8,15,.34],[14,-7,16,.36],[-9,-21,17,.4],[8,-22,16,.36],[19,22,15,.34],[-21,17,16,.36],[6,31,14,.3],[-5,34,15,.3]])tree(x,z,h,r,rnd(-.12,.12),3);
for(let i=0;i<110;i++){const a=i/110*6.283+rnd(-.05,.05),r=rnd(27,58);let x=Math.cos(a)*r,z=-4+Math.sin(a)*r;if(Math.abs(x+(z-0)*.44)<5&&z>14&&z<44)x+=11;tree(x,z,rnd(10,21),rnd(.2,.42),rnd(-.2,.2),2);}
// fallen logs
for(const [x,z,ang,len,r] of [[-8,17,.5,3.4,.2],[6,20,-.7,2.6,.15],[-11,12,.9,2.4,.17],[10,-16,.3,3,.2],[-12,-15,-.6,2.6,.16]]){const dir=V(1,0,0).applyAxisAngle(V(0,1,0),ang),a=V(x,gy(x,z)+r*.8,z).addScaledVector(dir,-len/2),b=a.clone().addScaledVector(dir,len);const mat=lam(0x232b2c,{map:wood('#8a8f86',1,1,2)});bar(s,a,b,r,mat,r*.8,11);for(const k of [.25,.62,.86]){const p=a.clone().lerp(b,k);bar(s,p,p.clone().add(V(rnd(-.3,.3),rnd(.2,.55),rnd(-.3,.3))),r*.35,mat,.02,6);}trunks.push([x,z,.9]);}
// mist all around
for(let i=0;i<130;i++){const a=rnd(0,6.3),r=rnd(12,30);const x=Math.cos(a)*r,z=-4+Math.sin(a)*r;glow(s,0x5d93ad,x,gy(x,z)+rnd(.3,.9),z,rnd(4,9),rnd(.8,1.9),rnd(.06,.14),false);}
for(let i=0;i<100;i++){const a=i/100*6.283,r=rnd(36,52);glow(s,0x4f87a6,Math.cos(a)*r,rnd(0,6),-4+Math.sin(a)*r,rnd(10,22),rnd(4,9),rnd(.1,.2),false);}
return {gy,trunks,doors};}
