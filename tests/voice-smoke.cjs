const fs=require("fs"),vm=require("vm"),assert=require("assert");
const clips=JSON.parse(require("child_process").execFileSync(process.execPath,["scripts/export-lesson-audio.cjs"],{maxBuffer:10*1024*1024}));
for(const c of clips){
 const file=fs.readFileSync("web/audio/"+c.track+"/"+c.index+"-"+c.stage+".mp3");
 assert(file.length>1000);
 assert(file.subarray(0,3).toString()==="ID3"||(file[0]===255&&(file[1]&224)===224));
}
let elements=new Map(),last;
function $(id){if(!elements.has(id))elements.set(id,{classList:{toggle(){}}});return elements.get(id)}
class Audio {
 constructor(src){this.src=src;this.paused=true;last=this}
 play(){this.paused=false;this.onplay?.();return Promise.resolve()}
 pause(){this.paused=true;this.onpause?.()}
}
let context={$,Audio,window:{},localStorage:{getItem(){return null},setItem(){}},track:{id:clips[0].track},current:0};
vm.createContext(context);
vm.runInContext(fs.readFileSync("web/rpg-voice.js","utf8"),context);
const run=s=>vm.runInContext(s,context);
run("bindNpcVoice(0)");
assert.equal(last.src,"audio/"+clips[0].track+"/0-0.mp3?v=8");
run('bindNpcVoice(0,"arxeolog")');
assert.equal(last.src,"audio/terms/arxeolog-0.mp3?v=1");
$("voicePlay").onclick();assert(last.paused);
$("voicePlay").onclick();assert(!last.paused);
$("voiceToggle").onclick();assert(last.paused);
assert.equal(run("voiceEnabled"),false);
$("voiceToggle").onclick();assert(!last.paused);
run("stopNpcVoice()");assert(last.paused);
console.log(clips.length+" audio files and playback controls verified");
