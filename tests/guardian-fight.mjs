import assert from "node:assert/strict";
import * as T from "../web/vendor/three.module.min.js";
import {createGuardian} from "../web/guardian-model.js";
import {createGuardianFight} from "../web/guardian-fight.js";
class Element {
 constructor(){this.style={};this.children=new Map()}
 querySelector(id){if(!this.children.has(id))this.children.set(id,new Element());return this.children.get(id)}
}
globalThis.document={createElement:()=>new Element()};
const scene=new T.Scene(),guardians=[0,1,2].map(i=>createGuardian(T,i));
let quizzes=0;
const fight=createGuardianFight(T,guardians,()=>0,scene,{appendChild(){}},()=>{},()=>quizzes++);
fight.reset([[0,0],[5,0],[10,0]]);
const state={current:0,done:0,progress:0,study:0,modal:false,warping:false};
fight.cast(state,0,0);assert.equal(quizzes,0);
state.progress=3;
for(let i=0;i<3;i++){fight.cast(state,0,0);fight.update(.7,i,state,0,0,1)}
assert.equal(quizzes,1);
console.log("Guardian encounter gates and quiz transition verified");
