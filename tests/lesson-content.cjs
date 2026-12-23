const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({});
for(const file of ["web/curriculum.js","web/authored-lessons.js","web/intro-details.js","web/fifth-details.js","web/lesson-expansions.js","web/lesson-terms.js","web/lesson-guides.js"])
 vm.runInContext(fs.readFileSync(file,"utf8"),ctx);
const tracks=vm.runInContext("CURRICULUM",ctx);
const authored=vm.runInContext("AUTHORED_LESSONS",ctx);
const pages=vm.runInContext("guidePages",ctx);
const terms=vm.runInContext("lessonTermStages",ctx);
let count=0;
for(const track of tracks){
 if(track.grade!==5){
  let rows=authored[track.id]?.trim().split("\n");
  assert.equal(rows?.length,track.entries.length,track.id);
  rows.forEach((r,i)=>assert.equal(r.split("|").length,3,track.id+" "+i));
 }
 track.entries.forEach((entry,i)=>{
  let p=pages(entry,track,i);
  assert.equal(p.length,3);
  assert.equal(new Set(p.map(x=>x.text)).size,3,track.id+" "+i);
  p.forEach(x=>{assert(x.text.length>=20);assert(!/^\+/.test(x.text))});
  const ids=terms(entry,p).flat().map(t=>t.id);
  assert.equal(new Set(ids).size,ids.length);
  if(track.grade===5)p.forEach(x=>assert(x.text.length>=90,track.id+" "+i));
  count++;
 });
}
console.log(count+" topics checked");
