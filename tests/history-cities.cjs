const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({esc:s=>String(s).replaceAll("&","&amp;")});
for(const file of ["curriculum","history-cities","rpg-collection"])
 vm.runInContext(fs.readFileSync("web/"+file+".js","utf8"),ctx);
const tracks=vm.runInContext("CURRICULUM",ctx);
const cityFor=vm.runInContext("historyCityFor",ctx);
const routes=vm.runInContext("CITY_ROUTES",ctx);
let n=0;
for(const t of tracks){
 assert.equal(routes[t.id].trim().split(/\s+/).length,t.entries.length,t.id);
 t.entries.forEach((e,i)=>{
  const m=cityFor(t,i);
  assert(m.city&&m.country&&m.building&&m.shape,t.id+" "+i);
  assert(Number.isFinite(m.lat)&&Math.abs(m.lat)<=90);
  assert(Number.isFinite(m.lon)&&Math.abs(m.lon)<=180);
  n++;
 });
}
ctx.track=tracks[0];
let region=vm.runInContext("geoMapMarkup(0,0)",ctx);
assert(region.includes("Toshkent")&&region.includes("world-map.svg"));
let world=vm.runInContext('geoView="world";geoMapMarkup(0,0)',ctx);
assert(world.includes('viewBox="0 0 900 450"'));
console.log(n+" geographic lesson locations verified");
