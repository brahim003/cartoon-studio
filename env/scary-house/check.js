const path=require('path'),fs=require('fs'),g=require('child_process').execSync('npm root -g').toString().trim();const {chromium}=require(g+'/playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:900,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
await p.goto('file://'+__dirname+'/world/index.html?test');await p.waitForFunction(()=>window.ready,null,{timeout:500000});
fs.mkdirSync('chk',{recursive:true});
for(const n of process.argv[2].split(',')){await p.evaluate(n=>{api.go(n);api.still();},n);await p.screenshot({path:'chk/'+n+'.png',timeout:200000});console.log(n);}
await b.close();})();
