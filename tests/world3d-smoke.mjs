import assert from 'node:assert/strict';
import * as T from '../web/vendor/three.module.min.js';
import {makeSceneKit,districts} from '../web/world3d-scene.js';

globalThis.document={createElement(){return {width:0,height:0,getContext(){return {
 fillRect(){},beginPath(){},ellipse(){},fill(){},createLinearGradient(){return {addColorStop(){}}}
}}}}};
const kit=makeSceneKit(T),scene=new T.Scene();
kit.createLandscape(scene,{title:'Kirish',track:'5-tarix',current:0});
assert.equal(districts.length,4);
for(const [x,z] of districts){
 assert(Number.isFinite(kit.ground(x,z)));
 assert.equal(kit.blocked(x,z),false);
 assert.equal(kit.blocked(x,z-36),true);
}
assert(scene.userData.sun);
let count=0;scene.traverse(o=>{if(o.isInstancedMesh)count++});
assert(count>0);
const hero=kit.character(3);hero.animate(1,true);
const portal=kit.portal();portal.animate(1,true);
console.log('Connected 3D districts, scenery, characters and portal verified');
