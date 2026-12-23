"use strict";
// Original explanations for terms used in the lesson passages.
// The patterns match inflected Uzbek forms. Each explanation has its own audio.
const LESSON_TERMS=[
 ["arxeolog",/arxeolog/i,"Arxeologiya o‘tmishning moddiy izlarini o‘rganadi. Masalan, sopol idishning shakli va u topilgan qatlam manzilgohning qaysi davrga tegishli ekanini aniqlashga yordam beradi. Topilmaning joylashuvi ham dalil hisoblanadi."],
 ["xronologiya",/xronolog/i,"Xronologiya voqealarni vaqt tartibida joylashtirish usulidir. Miloddan avvalgi sanalarda katta raqam oldin keladi. Masalan, miloddan avvalgi besh yuzinchi yil to‘rt yuzinchi yildan oldin bo‘lgan."],
 ["taqvim",/taqvim|kalendar/i,"Taqvim kun, oy va yillarni hisoblash tizimidir. Turli xalqlar yilni hisoblashda Quyosh yoki Oy harakatiga tayangan. Shu sababli bir voqeaning sanasi turli taqvimlarda boshqacha yozilishi mumkin."],
 ["manba",/tarixiy manba|yozma manba|moddiy manba/i,"Tarixiy manba o‘tmish haqida dalil beradi. Yozma hujjatdagi ma’lumotni buyum yoki boshqa hujjat bilan solishtirish mumkin. Muallif kim bo‘lgani va manba qachon yaratilgani xulosani baholashga yordam beradi."],
 ["arxiv",/arxiv/i,"Arxiv hujjatlar saqlanadigan muassasa yoki hujjatlar majmuasidir. Unda qarorlar, maktublar va suratlar bo‘lishi mumkin. Hujjatning kelib chiqishi aniqlansa, undan tarixiy savolga javob topishda foydalanish osonlashadi."],
 ["muzey",/muzey/i,"Muzey tarixiy buyumlarni saqlaydi, o‘rganadi va namoyish etadi. Eksponat yonidagi izoh uning qayerdan topilgani va qaysi davrga tegishli ekanini bildirishi mumkin."],
 ["davlatchilik",/davlatchilik/i,"Davlatchilik aholisi va hududi bo‘lgan siyosiy tuzilmaning shakllanishi bilan bog‘liq. Boshqaruv, soliq yig‘ish va qarorlarni amalga oshirish davlat faoliyatining muhim jihatlaridir."],
 ["imperiya",/imperiya/i,"Imperiya ko‘pincha turli xalqlar va hududlarni bir hokimiyatga birlashtirgan yirik siyosiy tuzilmadir. Markaz bilan chekka hududlar o‘rtasidagi boshqaruv munosabatlari har bir imperiyada farq qilgan."],
 ["respublika",/respublika/i,"Respublikada davlat hokimiyatining oliy organlari muayyan tartib asosida shakllanadi. Davlat boshlig‘i lavozimi odatda meros qilib qoldirilmaydi. Respublikalarning boshqaruv shakllari turlicha bo‘lishi mumkin."],
 ["monarxiya",/monarx/i,"Monarxiyada oliy hukmdor hokimiyati ko‘pincha sulola ichida meros orqali o‘tadi. Ayrim monarxiyalarda hukmdorning vakolatlari qonun yoki vakillik organlari bilan cheklangan."],
 ["sulola",/sulola/i,"Sulola hukmdorlar oilasining avlodlar davomida hokimiyatda bo‘lishi bilan bog‘liq. Sulola almashganda davlat nomi saqlanib qolishi yoki boshqaruv tartibi o‘zgarishi mumkin."],
 ["feodal",/feodal/i,"Feodal munosabatlarda yerga egalik va undan olinadigan daromad siyosiy mavqega kuchli ta’sir ko‘rsatgan. Dehqonlar bilan yer egalari o‘rtasidagi majburiyatlar hudud va davrga qarab farqlangan."],
 ["markazlashuv",/markazlash/i,"Davlat markazlashuvi mahalliy hokimlar vakolatlarining bir markazga ko‘proq bo‘ysunishini anglatadi. Yagona boshqaruv va soliq tizimi hukmdorga hududni boshqarishda yordam bergan."],
 ["parlament",/parlament/i,"Parlament vakillik va qonun chiqarish bilan bog‘liq organ hisoblanadi. Uning tarkibi va vakolatlari tarix davomida o‘zgargan. Qonun chiqarish jarayonini tushunish uchun qaysi guruhlar vakillik qilganiga e’tibor bering."],
 ["general-shtatlar",/general shtatlar/i,"General shtatlar Fransiyada tabaqalar vakillari yig‘ini edi. Unda ruhoniylar, zodagonlar va uchinchi tabaqa vakillari qatnashgan. Yig‘in chaqirilishi qirol bilan tabaqalar o‘rtasidagi munosabatlarni ko‘rsatadi."],
 ["konstitutsiya",/konstitutsiya/i,"Konstitutsiya davlat tuzilishi va asosiy huquqlarni belgilovchi oliy yuridik kuchga ega hujjatdir. Undagi qoidalar davlat organlarining vakolatlarini tushunishga yordam beradi."],
 ["suverenitet",/suveren|mustaqillik/i,"Davlat suvereniteti uning o‘z hududida hokimiyat yuritishi va tashqi munosabatlarda mustaqil qaror qabul qilishini bildiradi. Mustaqillikdan keyin davlat institutlari va xalqaro aloqalarni rivojlantirish zarurati yuzaga keladi."],
 ["mustamlaka",/mustamlaka/i,"Mustamlaka boshqa davlatning siyosiy yoki iqtisodiy nazoratiga tushgan hududdir. Nazorat shakli va mahalliy aholining huquqlari turli davrlarda turlicha bo‘lgan."],
 ["industrial",/industrial|sanoatlash/i,"Industrial jamiyatda sanoat ishlab chiqarishi va mashinalarning o‘rni ortadi. Zavodlar ishchi kuchini shaharlarga jalb qiladi. Natijada transport, uy-joy va mehnat sharoiti bilan bog‘liq yangi masalalar paydo bo‘ladi."],
 ["inqilob",/inqilob/i,"Inqilob jamiyat yoki siyosiy tizimda keskin o‘zgarish yuz beradigan jarayondir. Uning sabablarini iqtisodiy sharoit, hokimiyat va aholi talablari bilan bog‘lab o‘rganish mumkin."],
 ["islohot",/islohot/i,"Islohot mavjud tizimning muayyan qismlarini o‘zgartirishga qaratiladi. Uni baholashda maqsad, amalga oshirish jarayoni va natijani alohida ko‘rib chiqish foydali."],
 ["savdo",/savdo|karvon/i,"Savdo orqali mahsulot va xizmatlar almashilgan. Uzoq masofali yo‘llar shaharlardagi bozorlarni bog‘lagan. Savdogarlar bilan birga til, bilim va madaniy odatlar ham tarqalgan."],
 ["sug‘orish",/sug‘or/i,"Sug‘orish suvni dalalarga yetkazish jarayonidir. Kanallarni qurish va tozalash ko‘p mehnat talab qilgan. Suv taqsimoti vohalardagi dehqonchilik va aholi hayotiga ta’sir ko‘rsatgan."],
 ["soliq",/soliq/i,"Soliq davlat ehtiyojlari uchun yig‘iladigan to‘lovdir. Tarixda u pul yoki mahsulot shaklida undirilgan. Soliqning kimdan va qanday olinishi jamiyatdagi munosabatlarni tushunishga yordam beradi."],
 ["hunarmandchilik",/hunarmand/i,"Hunarmandchilikda ustalar maxsus ko‘nikma bilan buyum tayyorlaydi. Sopolchilik, to‘qimachilik va zargarlik shahar xo‘jaligida muhim o‘rin tutgan. Ustalar bilimini shogirdlariga o‘rgatgan."],
 ["madrasa",/madrasa/i,"Madrasa ta’lim muassasasi bo‘lgan. Unda o‘qitilgan fanlar va ta’lim tartibi davrga qarab o‘zgargan. Madrasa binolari ilmiy va madaniy hayot tarixini o‘rganishga yordam beradi."],
 ["maqbara",/maqbara/i,"Maqbara dafn bilan bog‘liq me’moriy inshootdir. Uning qurilish materiali, bezagi va yozuvlari me’morlar mahorati hamda davr haqida ma’lumot berishi mumkin."],
 ["rasadxona",/rasadxona/i,"Rasadxona osmon jismlarini kuzatish uchun xizmat qilgan joydir. Kuzatuvlar natijasi muntazam qayd etilib, astronomik jadvallar tuzishda ishlatilgan."],
 ["jadid",/jadid/i,"Jadidlar ta’lim va madaniyatni yangilashga intilgan ma’rifatparvarlar edi. Ular yangi usul maktablari, gazeta va kitoblar orqali bilim tarqatishga harakat qilgan."],
 ["diplomatiya",/diplomati|diplomat/i,"Diplomatiya davlatlar o‘rtasidagi aloqalarni muzokara va kelishuvlar orqali yuritishni anglatadi. Elchilar va shartnomalar bu munosabatlarni o‘rganishda muhim manbalardir."],
 ["globallashuv",/globallash/i,"Globallashuv mamlakatlar o‘rtasidagi iqtisodiy, madaniy va axborot aloqalarining kengayishidir. Masalan, bir mamlakatda yaratilgan texnologiya boshqa hududlarda ham qo‘llanishi mumkin."],
 ["urbanizatsiya",/urbanizats/i,"Urbanizatsiya shaharlar va shahar aholisi ulushining o‘sishi bilan bog‘liq. Ish o‘rinlari, transport va ta’lim imkoniyatlari odamlarning shaharga ko‘chishiga ta’sir qilishi mumkin."],
 ["sanoat inqilobi",/sanoat inqilob/i,"Sanoat inqilobi ishlab chiqarishda mashinalar va fabrikalar keng qo‘llana boshlagan o‘zgarishlar majmuasidir. Mehnat unumdorligi oshishi bilan ishchilar turmushi va shaharlar tuzilishi ham o‘zgargan."],
 ["tabaqa",/tabaqa/i,"Tabaqa jamiyatdagi huquq va majburiyatlari o‘xshash bo‘lgan guruhni anglatadi. O‘rta asrlarda tabaqalarning siyosiy mavqei bir xil bo‘lmagan."],
 ["konfederatsiya",/konfederats/i,"Konfederatsiya mustaqil siyosiy birliklarning muayyan maqsad yo‘lida tuzgan ittifoqidir. Uning umumiy organlari a’zolarning kelishuviga tayanadi."],
 ["federatsiya",/federats/i,"Federatsiyada vakolatlar umumiy davlat organlari va uning tarkibiy birliklari o‘rtasida taqsimlanadi. Har bir federatsiyaning aniq tartibi konstitutsiyada belgilanadi."],
 ["xoqonlik",/xoqonlik/i,"Xoqonlik hukmdori xoqon deb atalgan siyosiy tuzilmani bildiradi. Uning tarkibidagi qabilalar va hududlar bilan munosabatlar davr davomida o‘zgarib turgan."],
 ["voha",/voha/i,"Voha atrofidagi quruq hududga qaraganda suv va o‘simlikka boyroq joydir. Sug‘orish imkoniyati sababli ko‘plab qadimgi manzilgohlar vohalarda shakllangan."],
 ["polis",/\bpolis\b/i,"Polis qadimgi yunon shahar-davlatidir. Uning hududiga shahar bilan birga atrofdagi yerlar ham kirgan. Fuqarolik va siyosiy ishtirok tartibi polislar orasida farqlangan."],
 ["demokratiya",/demokrati/i,"Demokratiya siyosiy qarorlar qabul qilishda xalq ishtirokini nazarda tutadi. Qadimgi Afinada siyosiy huquq barcha aholiga tegishli bo‘lmagan. Zamonaviy demokratiya bilan farqini shu jihatdan ko‘rish mumkin."],
 ["reformatsiya",/reformats/i,"Reformatsiya XVI asr Yevropasida cherkov hayotini o‘zgartirishga qaratilgan harakatlar bilan bog‘liq. Uning natijasida yangi diniy yo‘nalishlar va siyosiy ziddiyatlar yuzaga kelgan."],
 ["uyg‘onish",/uyg‘onish/i,"Uyg‘onish davri Yevropada qadimgi madaniyatga qiziqish, san’at va ilm-fanning rivoji bilan bog‘liq. Rassomlar va olimlar kuzatish hamda tajribaga katta e’tibor berganlar."],
 ["integratsiya",/integrats/i,"Integratsiya alohida davlat yoki iqtisodiy tizimlar o‘rtasidagi aloqalarning chuqurlashishidir. Savdo qoidalarini muvofiqlashtirish va umumiy tashkilotlar tuzish bunga misol bo‘la oladi."],
 ["fabrika",/fabrika|zavod/i,"Fabrika ishlab chiqarish jarayonini bir joyda tashkil etadi. Mashinalar va mehnat taqsimoti ko‘p mahsulot tayyorlashga imkon bergan. Ish vaqti hamda mehnat sharoiti sanoat jamiyatining muhim masalalariga aylangan."],
 ["ijtimoiy",/ijtimoiy qatlam|ijtimoiy guruh/i,"Ijtimoiy guruhlar mavqe, kasb yoki mulk kabi belgilar asosida ajratilishi mumkin. Tarixchi ularning kundalik turmushi va o‘zaro munosabatlarini solishtiradi."],
 ["xalqaro-tashkilot",/BMT|Birlashgan Millatlar/i,"Birlashgan Millatlar Tashkiloti davlatlar o‘rtasida hamkorlikni rivojlantirish uchun tuzilgan. Bosh Assambleyada a’zo davlatlar vakillari global masalalarni muhokama qiladi."],
 ["konferensiya",/konferensiya/i,"Konferensiya muayyan masalalarni muhokama qilish uchun vakillar yig‘iladigan tadbirdir. Tarixiy konferensiyani o‘rganishda ishtirokchilar, kun tartibi va yakuniy qarorlarni ajratib ko‘ring."],
 ["darslik",/darslik/i,"Darslikdagi sarlavha mavzuning yo‘nalishini bildiradi. Ajratilgan atamalarni izohlash, rasmlarni matn bilan bog‘lash va savollarga javob berish o‘qilgan mazmunni tushunishga yordam beradi."],
 ["xarita",/xarita/i,"Tarixiy xarita ma’lum davrdagi hududlar va yo‘llarni ko‘rsatadi. Uning shartli belgilarini o‘qib, xarita qaysi vaqtga tegishli ekanini tekshiring."],
 ["manzilgoh",/manzilgoh/i,"Manzilgoh odamlar yashagan joydir. Uy qoldiqlari, sopol buyumlar va o‘choq izlari u yerda qanday hayot kechganini tushunishga yordam beradi."],
 ["sanat",/san’at|sanati/i,"San’at insonning tasvir, musiqa, adabiyot va boshqa vositalar orqali fikr hamda tuyg‘ularni ifodalashidir. Qadimgi tasvirlarni o‘rganishda ularning qayerda yaratilgani va qanday ishlatilganiga qaraymiz."],
 ["urugchilik",/urug‘chilik/i,"Urug‘ jamoasida qarindoshlik munosabatlari muhim bo‘lgan. Birgalikda mehnat qilish va resurslardan foydalanish jamoa hayotini tashkil etishga yordam bergan."],
 ["ahamoniy",/aham(o|о)niy/i,"Ahamoniylar davlati qadimgi Eron hududida shakllangan yirik davlat edi. Uning tarkibiga Markaziy Osiyoning ayrim hududlari ham kirgan. Boshqaruvda viloyatlar muhim o‘rin tutgan."],
 ["yunon",/qadimgi yunon|yunoniston|yunon-fors/i,"Qadimgi Yunonistonda shahar-davlatlar siyosiy hayotning muhim markazlari edi. Afina va Sparta boshqaruv hamda tarbiya tizimlari bilan farqlangan. Ularning madaniy merosi falsafa, teatr va ilmiy tafakkurda ko‘rinadi."],
 ["gladiator",/gladiator/i,"Qadimgi Rimda gladiatorlar tomosha tadbirlarida qatnashgan. Ularning ko‘pchiligi qullar bo‘lgan. Bu hodisani Rim jamiyatidagi huquq va ijtimoiy tengsizlik bilan bog‘lab o‘rganamiz."],
 ["xristianlik",/xristian/i,"Xristianlik dastlab Rim imperiyasi hududida tarqalgan dinlardan biri edi. O‘rta asrlarda cherkov ta’lim, madaniyat va siyosiy hayotga katta ta’sir ko‘rsatgan."],
 ["xattotlik",/xattot/i,"Xattotlik yozuvni badiiy va aniq shaklda bitish san’atidir. Qo‘lyozmalarda matnning yozilishi, bezagi va sahifadagi joylashuvi xattot mahoratini aks ettiradi."],
 ["miniatyura",/miniatyura/i,"Miniatyura ko‘pincha qo‘lyozma kitoblaridagi kichik rangtasvir asaridir. Undagi ranglar, odamlar va binolar asar voqealarini tasvirlashga xizmat qilgan."],
 ["xorazmshoh",/xorazmshoh/i,"Xorazmshohlar davlati XII asr oxiri va XIII asr boshlarida keng hududlarni boshqargan. Siyosiy markazlar va mahalliy hokimlar o‘rtasidagi munosabatlar uning barqarorligiga ta’sir qilgan."],
 ["eftaliy",/eftaliy/i,"Eftaliylar V va VI asrlarda Markaziy Osiyo tarixida muhim siyosiy kuch bo‘lgan. Ular haqidagi ma’lumotlar turli yozma manbalar va tangalar orqali o‘rganiladi."],
 ["gaznaviy",/g‘aznaviy/i,"G‘aznaviylar davlati markazi G‘azna shahri bilan bog‘liq edi. Sulola hukmronligi davrida Afg‘oniston va unga tutash hududlarning siyosiy hamda madaniy hayoti o‘zgardi."],
 ["xorazmiy",/al-xorazmiy/i,"Muhammad al-Xorazmiy matematika va astronomiya rivojiga hissa qo‘shgan olimdir. Uning algebra bilan bog‘liq asarlari hisoblash masalalarini tartibli usulda tushuntirishga xizmat qilgan."],
 ["farobiy",/farobiy/i,"Abu Nasr Farobiy falsafa, mantiq va ilm tasnifi bilan shug‘ullangan. Uning asarlarida bilim va jamiyat haqidagi savollar muhim o‘rin egallaydi."],
 ["ibnsino",/ibn sino/i,"Abu Ali ibn Sino tibbiyot va falsafaga oid asarlar yozgan. Uning «Tib qonunlari» asari uzoq vaqt tibbiy bilimlarni o‘rganishda qo‘llangan."],
 ["navoiy",/navoiy/i,"Alisher Navoiy turkiy adabiyot rivojida muhim o‘rin tutgan shoir va mutafakkirdir. Uning asarlarida inson, adolat, til va madaniyat masalalari yoritilgan."],
 ["ulugbek",/ulug‘bek/i,"Mirzo Ulug‘bek hukmdor va astronom sifatida tanilgan. Samarqanddagi rasadxona faoliyati hamda olimlar bilan hamkorlik uning ilmiy merosida muhim o‘rin tutadi."],
 ["temuriy",/temuriy|ikkinchi renessans/i,"Temuriylar davrida Movarounnahr va Xurosonda shahar madaniyati, me’morchilik va ilm-fan rivojlandi. Samarqand va Hirot muhim madaniy markazlar edi."],
 ["shayboniy",/shayboniy/i,"Shayboniylar Movarounnahrda XVI asr boshida hokimiyatni qo‘lga kiritgan sulola edi. Ularning davrida siyosiy markazlar va madaniy hayotdagi o‘zgarishlarni kuzatamiz."],
 ["qoraqalpoq",/qoraqalpoq/i,"Qoraqalpoqlar tarixida Amudaryo quyi oqimi va Orolbo‘yi muhim geografik o‘rin tutadi. Dehqonchilik, chorvachilik va baliqchilikning ulushi yashash sharoitiga bog‘liq bo‘lgan."],
 ["qoqon",/qo‘qon/i,"Qo‘qon xonligi Farg‘ona vodiysi bilan bog‘liq siyosiy tuzilma edi. Uning shaharlarida savdo, hunarmandchilik va adabiy hayot rivojlangan."],
 ["1916-qozgolon",/1916-yil.*qo‘zg‘olon|qo‘zg‘olon.*1916/i,"1916-yil Turkistondagi qo‘zg‘olon mustamlaka siyosati va mehnat safarbarligi haqidagi qaror bilan bog‘liq edi. Uning sabablarini aholi zimmasidagi iqtisodiy yuk va siyosiy sharoit bilan birga ko‘rib chiqamiz."],
 ["sovet",/sovet hokimiyati|sovet davri/i,"Sovet boshqaruvi davrida siyosiy va iqtisodiy qarorlar markazlashgan tizim orqali amalga oshirilgan. Mahalliy hayotga ta’sirini baholash uchun qarorlar bilan aholining tajribasini solishtiramiz."],
 ["renessans",/renessans/i,"Renessans ilm-fan, san’at va madaniyatdagi yuksalish davrini ifodalash uchun ishlatiladi. Turli mintaqalardagi yuksalishlarning vaqti va sharoiti o‘ziga xos bo‘lgan."],
 ["gumanizm",/gumanizm/i,"Gumanizm Yevropa Uyg‘onish davrida insonning bilim va ijod imkoniyatlariga e’tibor qaratgan yo‘nalish edi. Qadimgi matnlarni o‘rganish uning rivojiga yordam berdi."],
 ["kashfiyot",/geografik kashfiyot/i,"Buyuk geografik kashfiyotlar davrida yevropalik dengizchilar yangi dengiz yo‘llarini izladilar. Bu sayohatlar mahalliy xalqlar uchun mustamlakachilik va iqtisodiy bosim oqibatlarini ham keltirdi."],
 ["yuz-yillik",/yuz yillik urush/i,"Yuz yillik urush Angliya va Fransiya o‘rtasidagi uzoq davom etgan mojarolar davri edi. Sulolaviy da’volar va hududiy manfaatlar uning sabablaridan bo‘lgan."],
 ["usmoniy",/usmoniy|usmonli/i,"Usmoniylar davlati Anadoluda shakllanib, keyinchalik Yevropa, Osiyo va Afrikaning ayrim hududlariga kengaydi. Istanbul uning siyosiy markaziga aylandi."],
 ["barqaror",/barqaror rivojlanish/i,"Barqaror rivojlanish iqtisodiy ehtiyojlar, jamiyat farovonligi va atrof-muhitni muvozanatda ko‘rib chiqishni talab qiladi. Resurslardan foydalanish kelajak avlodlarga ham ta’sir qiladi."],
 ["ilmfan",/ilm.fan|ilmiy.?(texnik|taraqqiyot)/i,"Ilmiy taraqqiyot kuzatish, tajriba va dalillarni tekshirish orqali bilimni kengaytiradi. Texnologiyalar ushbu bilimni kundalik hayotda qo‘llash imkonini beradi."],
 ["yodgorlik",/yodgorlik/i,"Tarixiy yodgorlik o‘tmishdan saqlangan inshoot yoki boshqa moddiy meros bo‘lishi mumkin. Uning sanasi va vazifasini aniqlashda yozuvlar, qurilish usuli va arxiv ma’lumotlari solishtiriladi."],
 ["yoshlar",/yoshlarga oid|yoshlar siyosati/i,"Yoshlarga oid davlat siyosati yoshlarning ta’lim olishi, rivojlanishi va jamiyat hayotida ishtirok etishini qo‘llab-quvvatlashga qaratiladi. Dasturlar natijasini baholashda ularning maqsadlari va amaliy ta’sirini o‘rganamiz."]
];

function lessonTermStages(entry,pages){
 let used=new Set(),out=[[],[],[]];
 pages.forEach((page,i)=>{
  let text=page.text+(i===0?" "+entry.title:"");
  for(let [id,pattern,explanation] of LESSON_TERMS){
   if(!used.has(id)&&pattern.test(text)){
    out[i].push({id,text:explanation,audioStage:LESSON_TERMS.findIndex(t=>t[0]===id)%3});used.add(id);
   }
  }
 });
 return out;
}
