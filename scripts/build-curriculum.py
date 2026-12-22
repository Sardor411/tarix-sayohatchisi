"""Build the playable curriculum from locally downloaded plans and textbooks.

Dependencies: openpyxl, xlrd, pypdfium2. See CURRICULUM.md for source files.
Usage: python scripts/build-curriculum.py PATH_TO_SOURCE_DIRECTORY
"""
import sys, json, re, math, unicodedata
from pathlib import Path
from collections import Counter
import openpyxl, xlrd, pypdfium2 as pdf

root=Path(sys.argv[1])
out=Path(__file__).resolve().parents[1]/"web"/"curriculum.js"
def clean(s):
 return re.sub(r"\s+"," ",str(s or "")).strip()
def norm(s):
 s=unicodedata.normalize("NFKC",s).lower().replace("’","").replace("‘","").replace("ʻ","").replace("'","").replace("￾","")
 return " ".join(re.findall(r"[\w]+",s))
stop=set("bilan uchun haqida tarixi tarix kirish davrida davri yillar yilda asrda asrlar va yoki ning davlat davlatining ozbekiston jahon mavzu mamlakat".split())
def tokens(s):
 return {w[:7] for w in norm(s).split() if len(w)>3 and w not in stop}
def readplan(f):
 if f.suffix==".xls":
  sh=xlrd.open_workbook(f).sheet_by_index(0); rows=[sh.row_values(i) for i in range(sh.nrows)]
 else:
  w=openpyxl.load_workbook(f,read_only=True,data_only=True);rows=list(w.worksheets[0].values);w.close()
 result=[];period="";half=""
 for row in rows:
  a,b=clean(row[0] if len(row)>0 else ""),clean(row[1] if len(row)>1 else "")
  if "CHORAK" in a.upper():period=a.split()[0];continue
  if "YARIM YILLIK" in a.upper():half=a.split()[0];period=half+" yarim yillik";continue
  m=re.match(r"^(\d+)\s*[-–]\s*dars",a,re.I)
  if not m or not b:continue
  if re.search(r"^(BSB|CHSB|nazorat ishi|takrorlash|yakuniy nazorat|test|tahlil)(?:\b|\s|[.:-])",b,re.I):continue
  n=int(m[1])
  if result and result[-1]["title"]==b and result[-1]["period"]==period:result[-1]["lessons"].append(n)
  else:result.append({"title":b,"lessons":[n],"period":period})
 return result
def getpages(f):
 d=pdf.PdfDocument(f); pages=[]
 for p in d:
  t=p.get_textpage();s=t.get_text_range().replace("￾","’");t.close();p.close()
  s=re.sub(r"(?<=\w)-\r?\n(?=\w)","",s)
  pages.append(clean(s))
 d.close();return pages
def cues(text,title):
 dates=[]
 for m in re.finditer(r"(?<!\d)(?:[1-9]\d{2,3})(?:\s*[-–]\s*\d{2,4})?\s*[-–]?\s*(?:yil(?:da|gi|lar|ning)?|asr(?:da|lar|ning|dagi)?)(?!\w)",text,re.I):
  v=clean(m.group())
  if v not in dates:dates.append(v)
 gazetteer="Amir Temur|Mirzo Ulug‘bek|Alisher Navoiy|Zahiriddin Muhammad Bobur|Muhammad Shayboniyxon|Jaloliddin Manguberdi|Muhammad Xorazmshoh|Chingizxon|Spitamen|To‘maris|Shiroq|Ismoil Somoniy|Abu Ali ibn Sino|Abu Rayhon Beruniy|Muhammad al-Xorazmiy|Ahmad Farg‘oniy|Mahmud Koshg‘ariy|Hammurapi|Kir II|Doro I|Aleksandr|Kleopatra|Perikl|Aristotel|Aflotun|Sokrat|Yuliy Sezar|Avgust|Konstantin|Karl Martell|Buyuk Karl|Xristofor Kolumb|Vasko da Gama|Martin Lyuter|Napoleon|Jorj Vashington|Abraham Linkoln|Otto fon Bismark|Vladimir Lenin|Iosif Stalin|Adolf Gitler|Uinston Cherchill|Franklin Ruzvelt|Islom Karimov|Shavkat Mirziyoyev|Samarqand|Buxoro|Xiva|Toshkent|Farg‘ona|Movarounnahr|Xorazm|Sug‘diyona|Baqtriya|Turkiston|Mesopotamiya|Nil|Afina|Sparta|Rim|Vizantiya|Konstantinopol|Quddus|Bag‘dod|London|Parij|Berlin|Madrid|Lissabon|Moskva|Pekin|Dehli|Vashington|Tokio|BMT|SSSR|Yevropa Ittifoqi|NATO"
 nt=norm(text);tt=norm(title);names=[]
 for name in gazetteer.split("|"):
  n=norm(name);pos=nt.find(n)
  if pos>=0:names.append((0 if n in tt else 1,pos,name))
 names.sort()
 return dates[:4],[n[2] for n in names[:5]]
def locate(plan,pages):
 pts=[tokens(p[:1000]) for p in pages]; ht=[tokens(p[:230]) for p in pages];heads=[norm(p[:250]) for p in pages]
 df=Counter(t for ps in pts for t in ps);N=len(pages)
 weight=lambda t:math.log(1+(N+1)/(df[t]+1))
 prev=5;matches=[]
 for j,item in enumerate(plan):
  title=item["title"];ts=tokens(title);den=sum(weight(t) for t in ts) or 1;nt=norm(title)
  expected=5+j*max(1,N-17)/max(1,len(plan))
  best=(-100,None)
  for i in range(max(5,prev-1),max(6,N-10)):
   overlap=sum(weight(t) for t in ts&pts[i])/den
   heading=sum(weight(t) for t in ts&ht[i])/den
   exact=1 if nt and nt in heads[i] else 0
   score=overlap*.62+heading*.30+exact*.15-min(abs(i-expected),100)*.003
   if score>best[0]:best=(score,i)
  score,i=best
  if i is not None and score>=.48:
   prev=max(prev,i);matches.append((i,round(score,2)))
  else:matches.append(None)
 return matches
def main():
 tracks=[]
 extra={}
 key=None
 for line in (Path(__file__).parent/"lesson-notes.txt").read_text(encoding="utf-8-sig").splitlines():
  if "|" not in line:
   if line.strip():key=line.strip()
  else:
   number,note=line.split("|",1)
   extra[(key,int(number))]=note
 notes=[line.split("|",1) for line in (Path(__file__).parent/"topic-notes.txt").read_text(encoding="utf-8-sig").splitlines() if "|" in line]
 for f in sorted(root.glob("www.idum*"),key=lambda x:(int(re.search(r"__(\d+)",x.name)[1]),x.name)):
  g=int(re.search(r"__(\d+)",f.name)[1]);subject="O‘zbekiston tarixi" if "ozbekiston" in f.name else "Jahon tarixi" if "jahon" in f.name else "Tarixdan hikoyalar" if g==5 else "Qadimgi dunyo tarixi"
  slug=f"{g}-sinf-"+({"O‘zbekiston tarixi":"ozbekiston-tarixi","Jahon tarixi":"jahon-tarixi","Tarixdan hikoyalar":"tarixdan-hikoyalar","Qadimgi dunyo tarixi":"qadimgi-dunyo-tarixi"}[subject])
  meta=json.loads((root/(slug+".json")).read_text(encoding="utf-8-sig"))
  alt={6:"6-alternate.pdf",8:"8-alternate.pdf",9:"9-alternate.pdf"}
  pdfname=alt[g] if (g==6 or (g==8 and "ozbekiston" in f.name) or (g==9 and "jahon" in f.name)) else slug+".pdf"
  pages=getpages(root/pdfname);plan=readplan(f);matches=locate(plan,pages)
  entries=[]
  for j,(item,match) in enumerate(zip(plan,matches)):
   title=item["title"];idx=match[0] if match else None
   txt=""
   if idx is not None:
    nxt=next((m[0] for m in matches[j+1:] if m and m[0]>idx),idx+2)
    txt=" ".join(pages[idx:min(idx+3,nxt)])
   dates,names=cues(txt,title)
   note=next((v for k,v in sorted(notes,key=lambda x:-len(norm(x[0]))) if norm(k) in norm(title)),"")
   note=note or extra.get((slug,j),"")
   if not note:raise ValueError(f"Missing lesson note: {slug} {j} {title}")
   entries.append({**item,"note":note,"page":idx+1 if idx is not None else None,"match":match[1] if match else None,"dates":dates,"names":names})
  tracks.append({"id":slug,"grade":g,"subject":subject,"bookUrl":("https://www.uzedu.online/books/731/731-dc9dc.pdf" if g==6 else "https://www.edutarix.uz/darsliklar/pdf/8-uzb.pdf" if pdfname=="8-alternate.pdf" else "https://www.edutarix.uz/darsliklar/pdf/9-jahon.pdf" if pdfname=="9-alternate.pdf" else meta["pdf"]),"bookPage":meta["url"],"planUrl":"https://idum.uz/wp-content/uploads/yillik-ish-reja/tarix/"+f.name,"entries":entries})
  print(slug,len(entries),"matched",sum(m is not None for m in matches),flush=True)
 tracks.sort(key=lambda t:(t["grade"],t["subject"]))
 for track in tracks:
  for field in ("bookUrl","bookPage","planUrl"):track.pop(field,None)
 out.write_text("const CURRICULUM = "+json.dumps(tracks,ensure_ascii=False,separators=(",",":"))+";\n",encoding="utf-8")
if __name__=="__main__":main()
