// vertical film-size stills without the interface
const g=require('child_process').execSync('npm root -g').toString().trim();const {chromium}=require(g+'/playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
await p.goto('file://'+__dirname+'/world/index.html?test');await p.waitForFunction(()=>window.ready,null,{timeout:500000});
await p.addStyleTag({content:'nav,#pad,p{display:none}'});
for(const n of process.argv[2].split(',')){await p.evaluate(n=>{api.go(n);api.hero.visible=false;api.still();},n);await p.screenshot({path:'chk/v-'+n+'.jpg',quality:92,timeout:300000});console.log(n);}
await b.close();})();
