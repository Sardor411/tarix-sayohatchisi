const fs=require("fs"),vm=require("vm"),ctx=vm.createContext({});
for(const f of ["web/curriculum.js","web/authored-lessons.js","web/intro-details.js","web/lesson-guides.js"])
 vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const tracks=vm.runInContext("CURRICULUM",ctx);
const authored=vm.runInContext("AUTHORED_LESSONS",ctx);
for(const t of tracks){
 if(process.env.TRACK && t.id!==process.env.TRACK)continue;
 if(!authored[t.id])continue;
 let rows=authored[t.id].trim().split("\n");
 console.log("\n"+t.id);
 t.entries.forEach((e,i)=>console.log(i,e.title.slice(0,39),"=>",(rows[i]||"MISSING").slice(0,48)));
}
