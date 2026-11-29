import subprocess
subprocess.run(['npx','--yes','esbuild@0.25.0','world/app.js','--bundle','--minify','--format=iife','--alias:three/addons=./node_modules/three/examples/jsm','--outfile=world/bundle.js','--log-level=warning'],check=True)
js=open('world/bundle.js').read().replace('</script','<\\/script')
h=open('world/page.html').read()
open('world/index.html','w').write('<!doctype html>\n'+h+'<script>setTimeout(()=>{\n'+js+'\n},30)</script>\n')
