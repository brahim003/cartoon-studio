const g=require('child_process').execSync('npm root -g').toString().trim();const {chromium}=require(g+'/playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:900,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/world/index.html?test');await p.waitForFunction(()=>window.ready,null,{timeout:500000});
console.log(await p.evaluate(()=>{const {w}=api;const walk=(from,pts)=>{let [x,y,z]=from;const log=[];for(const [tx,tz] of pts){let n=0;while(Math.hypot(tx-x,tz-z)>.05&&n++<2000){const d=Math.hypot(tx-x,tz-z),dx=(tx-x)/d*.04,dz=(tz-z)/d*.04,h=w.floorAt(x+dx,z+dz,y);if(h===null)return 'BLOCKED at '+[x,y,z].map(v=>v.toFixed(2))+' going to '+[tx,tz];x+=dx;z+=dz;y=h;}log.push(w.zoneOf({x,y:y+.1,z}));}return 'ok '+log.join('>');};
 const start=[0,1.32,2.5];
 return JSON.stringify({
 salon:walk(start,[[-2.1,-.2],[-3.8,-.2],[-4.2,.9],[-7.9,.9],[-8.3,-.3],[-7.9,.9],[-4.2,.9],[-3.8,-.2],[-2.1,-.2],[0,2.5]]),
 kitchen:walk(start,[[2.1,-.2],[3.8,-.2],[4.3,1.5],[4.5,-1.8],[5.5,-2.2],[4.5,-1.8],[4.3,1.5],[3.8,-.2],[2.1,-.2],[0,2.5]]),
 oldRoute:walk([0,w.ext.gy(0,13),13],[[0,5.2],[0,3],[-.25,-2.9],[-.25,-9.4],[-.7,-9.8],[-2.35,-10.55]]),
 tableBlocks:walk([4.3,1.32,-.25],[[7.5,-.25]])},null,1);}));
// real stick input: from the hall, push left into the salon
console.log(await p.evaluate(()=>{api.go('hall');api.hero.position.set(-1.9,1.32,-.2);api.S.yaw=0;api.sim(-1,0,1.2);api.still();return api.hero.position.toArray().map(v=>v.toFixed(2))+' zone '+api.w.zone();}));
await p.screenshot({path:'chk/enter-salon.png',timeout:200000});
for(const n of ['qddam','hall','droj','lbab-lmsdoud']){await p.evaluate(n=>{api.go(n);api.still();},n);await p.screenshot({path:'chk/'+n+'.png',timeout:200000});}
await b.close();})();
