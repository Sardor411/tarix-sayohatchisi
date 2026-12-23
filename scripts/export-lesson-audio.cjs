const fs=require("fs"),vm=require("vm"),path=require("path");
const root=path.resolve(__dirname,"..");
const ctx=vm.createContext({});
for(const file of ["web/curriculum.js","web/authored-lessons.js","web/intro-details.js","web/fifth-details.js","web/lesson-guides.js"])
 vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),ctx);
const clips=vm.runInContext(`CURRICULUM.flatMap(track=>track.entries.flatMap((entry,index)=>
 guidePages(entry,track,index).map((page,stage)=>({track:track.id,index,stage,text:page.text}))))`,ctx);
process.stdout.write(JSON.stringify(clips));
