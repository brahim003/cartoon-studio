const g=require('child_process').execSync('npm root -g').toString().trim();const {chromium}=require(g+'/playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:390,height:700}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/world/index.html?test');await p.waitForFunction(()=>window.ready,null,{timeout:500000});
const r=await p.evaluate(()=>{const {w,hero,S}=api,HY=1.32,HZ=-4.8,T=HY+w.hall.top;
 // pure floor-map walk along waypoints, 4 cm steps
 const walk=(from,pts)=>{let [x,y,z]=from;const log=[];for(const [tx,tz] of pts){let n=0;while(Math.hypot(tx-x,tz-z)>.05&&n++<2000){const d=Math.hypot(tx-x,tz-z),dx=(tx-x)/d*.04,dz=(tz-z)/d*.04;const h=w.floorAt(x+dx,z+dz,y);if(h===null)return {blocked:[x.toFixed(2),y.toFixed(2),z.toFixed(2)],target:[tx,tz],log};x+=dx;z+=dz;y=h;}log.push([+x.toFixed(2),+y.toFixed(2),+z.toFixed(2)].join(' '));}return {ok:true,log};};
 const y0=w.ext.gy(0,13);
 const up=walk([0,y0,13],[[0,9.2],[0,5.2],[0,3],[-.25,-2.9],[-.25,HZ+w.hall.zt-.5],[-.7,-9.8],[-2.35,-10.55]]);
 const back=walk([-2.35,T,-10.55],[[-.25,HZ+w.hall.zt-.5],[-.25,-2.9],[0,2.5],[0,5.2],[0,9.4],[4,12]]);
 const wall=walk([0,w.ext.gy(-12,-4),0].map((v,i)=>i===0?-12:i===2?-4:v),[[0,-4]]);
 return {up,back,wallMustBlock:wall.blocked||wall};});
console.log(JSON.stringify(r,null,1));
// real input: push the stick forward from the porch into the hall
await p.evaluate(()=>{api.go('bab-ddar');api.S.yaw=0;api.sim(0,-1,2);api.still();});await p.screenshot({path:'chk/walk-in.png',timeout:200000});
console.log(await p.evaluate(()=>api.hero.position.toArray().map(v=>v.toFixed(2)).join(' ')));
await b.close();})();
