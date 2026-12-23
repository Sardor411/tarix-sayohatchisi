// Usage: node scripts/build-world-map.cjs path/to/ne_110m_land.geojson
// Natural Earth public-domain 1:110m land polygons, equirectangular projection.
const fs=require("fs"),geo=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
let paths=[];
for(const f of geo.features){
 let polys=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
 for(const poly of polys){
  if(poly[0].every(p=>p[1]<-60))continue;
  let d=poly.map(ring=>ring.map(([lon,lat],i)=>
   (i?"L":"M")+(450+lon*2.5).toFixed(1)+" "+(225-lat*2.5).toFixed(1)).join("")+"Z").join("");
  paths.push('<path d="'+d+'"/>');
 }
}
fs.writeFileSync("web/world-map.svg",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 450"><rect width="900" height="450" fill="#254e68"/><g fill="#91a879" stroke="#718968" stroke-width=".5" fill-rule="evenodd">'+paths.join("")+'</g></svg>');
