// Real views to the outside: for every visible window, the exterior is rendered from the same eye
// position (moved so the window sits on the matching wall of the house) and shown inside the window.
import {THREE,R} from '../lib.js';
const FACADE={back:-12,front:4};
export function makePortals(scene,groups){
 const list=[];scene.updateMatrixWorld(true);
 for(const [zone,g] of groups)g.traverse(m=>{const u=m.userData.portal;if(!u)return;const p=m.getWorldPosition(new THREE.Vector3());
  const offset=new THREE.Vector3(u.x===undefined?0:u.x-p.x,0,u.x===undefined?0:FACADE[u.dir]-p.z);
  const mat=new THREE.ShaderMaterial({uniforms:{map:{value:null},res:{value:new THREE.Vector2(1,1)},gain:{value:1}},fog:false,
   vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform sampler2D map;uniform vec2 res;uniform float gain;void main(){gl_FragColor=vec4(texture2D(map,gl_FragCoord.xy/res).rgb*gain,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  m.material=mat;list.push({zone,m,mat,offset,dir:u.dir});});
 const targets=[],size=new THREE.Vector2(),frustum=new THREE.Frustum(),M=new THREE.Matrix4(),eye=new THREE.Vector3(),vcam=new THREE.PerspectiveCamera();
 const target=(i)=>{R.getDrawingBufferSize(size);const w=Math.round(size.x),h=Math.round(size.y);if(!targets[i])targets[i]=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:2});else if(targets[i].width!==w||targets[i].height!==h)targets[i].setSize(w,h);return targets[i];};
 function visible(zone,cam){cam.updateMatrixWorld(true);frustum.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));cam.getWorldPosition(eye);
  return list.filter(q=>q.zone===zone&&frustum.intersectsObject(q.m)&&(q.dir==='back'?eye.z>q.m.getWorldPosition(new THREE.Vector3()).z:eye.z<q.m.getWorldPosition(new THREE.Vector3()).z));}
 return {list,visible,target,vcam,size};}
