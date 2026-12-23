const fs=require("fs"),vm=require("vm"),assert=require("assert");
const c=new Proxy({}, {get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
const els=new Map(),timers=[];
class E{constructor(id){this.id=id;this.dataset={};this.style={};this.classList={toggle(){},add(){},remove(){}};this.open=false;this.width=480;this.height=240;this.listeners={}}set innerHTML(s){this.html=s;for(let m of s.matchAll(/id="([^"]+)"/g))if(!els.has(m[1]))els.set(m[1],new E(m[1]))}get innerHTML(){return this.html||""}getContext(){return c}querySelectorAll(){return []}addEventListener(k,f){this.listeners[k]=f}showModal(){this.open=true}close(){this.open=false;this.listeners.close?.()}scrollIntoView(){}}
for(let id of ["world","score","chapter","mission","level","modal","modalBody","panel","interact","attack","warp","warpBtn","taskHint","energyFill"])els.set(id,new E(id));
let doc={getElementById(id){if(!els.has(id))els.set(id,new E(id));return els.get(id)},querySelectorAll(){return []},querySelector(){return new E()},addEventListener(){}};
let next;let box={document:doc,window:{addEventListener(){}},localStorage:{getItem(k){return k==="ts-track-v2"?process.env.TEST_TRACK||null:null},setItem(){}},requestAnimationFrame(fn){next=fn},setTimeout(fn){timers.push(fn)},Image:class{constructor(){this.complete=false}},console,URL,Math};
vm.createContext(box);
for(let f of ["web/curriculum.js","web/rpg-scene.js","web/authored-lessons.js","web/intro-details.js","web/fifth-details.js","web/lesson-guides.js","web/rpg-voice.js","web/rpg-npc.js","web/history-cities.js","web/rpg-collection.js","web/rpg.js"])vm.runInContext(fs.readFileSync(f,"utf8"),box);
const run=s=>vm.runInContext(s,box);
next();run("requestWarp();visitNpc(2)");assert.equal(run("modalOpen"),false);
assert.equal(run("npcProgress()"),0);
run("completeStudy(0);startQuiz()");assert.equal(run("quizProgress()"),0);assert.equal(run("modalOpen"),false);
for(let i=0;i<3;i++){
 run("goToNpc()");for(let j=0;j<300&&!run("modalOpen");j++)next();
 assert.equal(run("modalOpen"),true);
 assert.equal(run("npcProgress()"),i);
 run("completeReading("+i+")");
 assert.equal(run("npcProgress()"),i+1);
 assert.equal(run("quizProgress()"),0);
 if(i<2)assert.equal(run("modalOpen"),false);
}
run("closeModal();startQuiz()");assert.equal(run("modalOpen"),true);
for(let i=0;i<3;i++){
 let q=run("makeQuestion("+i+")");assert(q.correct>=0&&q.correct<q.choices.length);
 run("completeStudy("+i+")");
 assert.equal(run("save.done"),i===2?1:0);
}
run("closeModal()");
assert.equal(run("save.score"),30);
assert(run("cityModel(0).building.length")>0);
run("requestWarp()");for(let i=0;i<400;i++)next();
assert.equal(run("warping"),true);
while(timers.length)timers.shift()();
assert.equal(run("current"),1);
assert.equal(run("npcProgress()"),0);
run("requestWarp()");assert.equal(run("autoWalk"),false);
for(let i=0;i<run("topics.length");i++){
 run("current="+i);
 assert(run("track.entries[current].note.length")>15);
 assert.equal(run("guidePages(track.entries[current],track,current).length"),3);
 for(let j=0;j<3;j++){
  assert(run("lessonSpeech(track.entries[current],"+j+").length")>0);
  let q=run("makeQuestion("+j+")");
  assert(q.choices.length>=2);assert(q.correct>=0&&q.correct<q.choices.length);
  assert(q.prompt.includes("_____"));
  assert.equal(new Set(q.choices).size,q.choices.length);
 }
}
console.log("In-game NPC lessons, questions, collection and teleport checks passed");
