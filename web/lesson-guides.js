"use strict";
// Additional explanations for the introductory course, in lesson-plan order.
const historyIntroGuides=[
 ["O‘zbekiston Markaziy Osiyoda joylashgan. U Qozog‘iston, Qirg‘iziston, Tojikiston, Afg‘oniston va Turkmaniston bilan chegaradosh. Toshkent mamlakatning poytaxti.","Samarqanddagi Registon yoki Buxorodagi tarixiy obidalar o‘tmish haqida hikoya qiladi. Bino yozma manbalar bilan birga o‘rganilsa, uning qachon va nima maqsadda qurilganini yaxshiroq bilamiz."],
 ["Tarixchi o‘tmishdagi odamlar hayoti, davlatlar va madaniyatni o‘rganadi. U yozma hujjat, buyum va og‘zaki xotiralarni tekshiradi.","Masalan, qadimgi tangadagi yozuv hukmdor nomini ko‘rsatishi mumkin. Tarixchi uni boshqa manbalar bilan solishtirib xulosa chiqaradi."],
 ["Mahalla tarixini o‘rganish uchun eski xarita, surat va odamlarning xotiralarini yig‘ish mumkin. Har bir manbaning qachon paydo bo‘lganini aniqlash kerak.","Masalan, eski suratdagi bino bugungi suratda bo‘lmasa, uning o‘rnida nima o‘zgarganini tekshiramiz. Ikki manbani taqqoslash xotiradagi xatolarni topishga yordam beradi."],
 ["Taqvim kun, oy va yilni hisoblash tizimidir. Quyosh yoki Oy harakatiga asoslangan taqvimlar turli xalqlarda qo‘llangan.","Oy taqvimidagi yil Quyosh yilidan qisqaroq. Shu sababli bir xil voqea ikki taqvimda turli sanalar bilan ifodalanishi mumkin."],
 ["Xronologiya voqealarni vaqt bo‘yicha tartiblaydi. Tarixchi avval voqea qachon bo‘lganini aniqlaydi, keyin uni boshqa voqealar bilan bog‘laydi.","Masalan, 1914-yilda boshlangan Birinchi jahon urushi 1918-yilda tugagan. Vaqt chizig‘i boshlanish va yakun orasidagi davrni ko‘rsatadi."],
 ["Miloddan avvalgi sanalarda vaqt oldinga siljigan sari yil raqami kamayadi. Milodiy sanalarda esa yil raqami ortib boradi.","Masalan, miloddan avvalgi 300-yil miloddan avvalgi 200-yildan oldin keladi. Tarixiy yil hisobida odatda nol yil ishlatilmaydi."],
 ["Arxeologlar qadimgi manzilgohlarni qazib, sopol, tangalar va bino qoldiqlarini o‘rganadi. Buyumning qaysi qatlamdan topilgani uning davrini aniqlashga yordam beradi.","Masalan, sopol idishning shakli va bezagi uni boshqa topilmalar bilan solishtirish imkonini beradi. Qatlam haqidagi ma’lumot yo‘qolsa, buyumni sanalash qiyinlashadi."],
 ["Xaritalar hududlarni kichraytirilgan ko‘rinishda tasvirlaydi. Tarixiy xaritada ma’lum davrning chegaralari, shaharlari va savdo yo‘llari ko‘rsatilishi mumkin.","Bir shaharning turli asrlardagi xaritalarini solishtirsak, uning kengaygan yoki toraygan joylarini ko‘ramiz."],
 ["Qadimgi odamlar suv, oziq va boshpana mavjud joylarni tanlagan. Ularning yashash izlari g‘orlar, ochiq manzilgohlar va daryo vodiylarida topiladi.","Tosh qurollar va gulxan izlari qadimgi odamlarning kundalik hayoti haqida dalil beradi."],
 ["Qadimgi odamlar qoyalarga hayvonlar va turli voqealarni tasvirlagan. Bunday tasvirlar san’atning qadimgi shakllaridan biridir.","Tasvirning ma’nosini tushunishda uning joylashuvi va yonidagi boshqa topilmalar ham o‘rganiladi. Har bir rasmning aniq ma’nosini bilish doim ham mumkin emas."],
 ["Yozuv belgilar orqali axborotni saqlash va uzatishga xizmat qiladi. Qadimgi jamiyatlarda hisob-kitob va boshqaruv yozuvdan foydalanishga ehtiyoj tug‘dirgan.","Mesopotamiyada loy taxtachalarga belgilar bosilgan. Yozma manbalar keyingi avlodlarga o‘sha davr hayotini o‘rganish imkonini beradi."],
 ["Avesto zardushtiylik bilan bog‘liq diniy matnlar majmuasidir. U qadimgi e’tiqodlar va axloqiy qarashlarni o‘rganishda muhim manba hisoblanadi.","Matnlar uzoq davr davomida shakllangan. Shu sababli ularni arxeologik dalillar bilan solishtirib o‘rganish foydali."],
 ["Muzey buyumlarni yig‘adi, saqlaydi va ko‘rgazmaga qo‘yadi. Har bir eksponat yonidagi izoh uning kelib chiqishi va vazifasini tushuntiradi.","Masalan, qadimgi idishning yoshi va topilgan joyi ma’lum bo‘lsa, u hunarmandchilik tarixini yoritadi."],
 ["Afsona va rivoyatlar og‘zaki tarqalgan hikoyalardir. Ularda tarixiy voqealar bilan birga badiiy tasavvur ham bo‘lishi mumkin.","Masalan, qahramon haqidagi rivoyatni o‘rganishda tarixchi yozma va moddiy dalillarni ham izlaydi."],
 ["Daryo vodiylarida dehqonchilik va sug‘orish rivojlanishi aholi zichligini oshirgan. Hunarmand va savdogarlar manzilgohlarga to‘plangan.","Shaharlar asta-sekin bozor, boshqaruv va madaniyat markazlariga aylangan."],
 ["Qadimgi davlatlarda hukmdor, boshqaruvchilar va soliq tizimi bo‘lgan. Sug‘orish inshootlari va jamoat ishlarini tashkil etish boshqaruvni talab qilgan.","Misrda fir’avnlar davlat tepasida turgan. Mesopotamiyada esa turli shahar-davlatlar mavjud bo‘lgan."],
 ["Yetti mo‘jiza qadimgi dunyodagi mashhur inshootlar ro‘yxatidir. Giza piramidalari Misrning yirik me’moriy yodgorliklaridir.","Piramidalar hukmdorlar maqbarasi sifatida qurilgan. Ularning kattaligi qadimgi qurilish va mehnatni tashkil etish imkoniyatlarini ko‘rsatadi."],
 ["Tangalar pul muomalasining moddiy dalilidir. Ularning metall turi, yozuvi va tasviri qaysi davrga mansubligini aniqlashga yordam beradi.","Bir hududdan boshqa davlat tangasi topilsa, bu savdo yoki boshqa aloqalar bo‘lganini ko‘rsatishi mumkin. Bitta topilma aloqaning barcha tafsilotini isbotlamaydi."],
 ["Savdo yo‘llari bozorlar va shaharlarga mahsulot yetkazgan. Karvonlar quruqlikda, kemalar esa suv yo‘llarida harakatlangan.","Ipak yo‘li orqali ipak bilan birga g‘oyalar, san’at va bilimlar ham tarqalgan."],
 ["Dengiz savdo yo‘llarini izlash Yevropa dengiz sayohatlarining kengayishiga turtki berdi. XV asr oxirida portugaliyalik dengizchilar Afrika atrofidan Hindistonga yo‘l ochdi.","Yangi yo‘llar savdoni o‘zgartirdi. Bu jarayon mustamlakachilik va mahalliy xalqlar uchun og‘ir oqibatlarga ham olib keldi."],
 ["Ishlab chiqarish vositalari odam mehnatini yengillashtiradi. Suv va shamol tegirmonlari energiyadan foydalanishning tarixiy misollaridir.","Sanoat inqilobida mashinalar mahsulotni ko‘proq miqdorda ishlab chiqarish imkonini berdi. Fabrikalar kengayishi mehnat sharoitini ham o‘zgartirdi."],
 ["G‘ildirakli aravalar quruqlikda yuk tashishni yengillashtirdi. Kemalar daryo va dengiz orqali katta hajmdagi yuklarni tashishga imkon berdi.","Keyinchalik temiryo‘l uzoq masofalarga tezroq qatnash imkonini yaratdi va shaharlar o‘rtasidagi savdoni kengaytirdi."],
 ["Aloqa vositalari xabarni masofaga uzatadi. Yozma xatlar va pochta xizmati xabar tashishning tarixiy shakllari bo‘lgan.","XIX asrda telegraf elektr signallari orqali xabar yuborishni tezlashtirdi. Keyin telefon va radio aloqa usullarini yanada kengaytirdi."],
 ["Markaziy Osiyoda matematika, astronomiya va tibbiyot rivojlangan. Muhammad al-Xorazmiy matematik asarlar yozgan, Ibn Sino tibbiyotga oid bilimlarni jamlagan.","Beruniy geografiya va astronomiya bilan shug‘ullangan. Olimlarning qo‘lyozmalari boshqa tillarga tarjima qilinib, keng hududlarga tarqalgan."],
 ["Mirzo Ulug‘bek XV asrda Samarqandda ilmiy muhitni rivojlantirdi. Rasadxonada osmon jismlarining harakati kuzatilgan.","Kuzatishlar asosida yulduzlar jadvali tuzildi. Bu jadval astronomik hisoblashlarda muhim manba bo‘lib xizmat qildi."],
 ["Adabiyot asarlarida davrning tili va insonlar qarashlari aks etadi. Alisher Navoiy turkiy adabiyot rivojiga katta hissa qo‘shgan.","Me’morchilik, musiqa va tasviriy san’at ham madaniy hayotning qismlaridir. Ularni o‘rganish uchun asar yaratilgan davrni bilish muhim."],
 ["Yevropada ilmiy yangilanish kuzatish va matematik hisobga tayanishni kuchaytirdi. Kopernik Yer va boshqa sayyoralar Quyosh atrofida aylanishini ilgari surgan.","Galiley teleskop yordamida osmonni kuzatgan. Yangi kuzatishlar eski tasavvurlarni tekshirishga yordam berdi."],
 ["Jadidlar Turkistonda yangi usul maktablarini rivojlantirdi. Ular savodxonlik, dunyoviy fanlar va matbuot orqali jamiyatni yangilashga intildilar.","Mahmudxo‘ja Behbudiy va Abdulla Avloniy ta’lim hamda madaniy hayotda faol bo‘lgan. Gazeta va kitoblar yangi fikrlarning tarqalishiga yordam berdi."],
 ["To‘maris haqidagi hikoya qadimgi yunon tarixchisi Gerodot asarida uchraydi. Shiroq haqidagi rivoyat ham qadimgi Markaziy Osiyo bilan bog‘liq.","Qadimgi mualliflar yozgan hikoyalarni o‘rganishda voqea bilan rivoyat qismlarini farqlash muhim."],
 ["Spitamen miloddan avvalgi IV asrda Sug‘diyona hududida Aleksandrga qarshi qarshilikka boshchilik qilgan. Bu voqealar qadimgi mualliflar asarlarida tasvirlangan.","Qarshilikning davom etishi hududni egallash va boshqarish murakkab bo‘lganini ko‘rsatadi."],
 ["VIII asrda Movarounnahrda Arab xalifaligi hukmronligi kengaydi. Mahalliy aholi orasida bunga qarshi harakatlar ham yuz berdi.","Muqanna harakati shu siyosiy jarayonning misollaridan biridir. Davrni o‘rganishda mahalliy va tashqi manbalarni solishtirish kerak."],
 ["Jaloliddin Manguberdi XIII asrda Xorazmshohlar davlati hukmdorlaridan biri bo‘lgan. U mo‘g‘ullar bosqiniga qarshi kurashgan.","Uning faoliyati haqidagi ma’lumotlar tarixiy asarlarda saqlangan. Davrni tushunish uchun Xorazmshohlar davlatidagi siyosiy vaziyatni ham ko‘rib chiqamiz."],
 ["Amir Temur XIV asrda Movarounnahrda hokimiyatni birlashtirdi. Samarqand davlatning siyosiy markaziga aylandi.","Temuriylar davrida shahar me’morchiligi va hunarmandchiligi rivojlandi. Saqlangan obidalar o‘sha davr qurilish an’analari haqida dalil beradi."],
 ["XIX asrda Rossiya imperiyasi Markaziy Osiyoga ta’sirini kengaytirdi. Turkistonning katta qismi imperiya ma’muriy boshqaruviga o‘tdi.","1917-yildan keyin siyosiy tizim yana o‘zgardi. Sovet boshqaruvi davrida iqtisodiy va madaniy siyosat markazdan boshqarildi."],
 ["Sharof Rashidov yozuvchi va davlat arbobi bo‘lgan. U 1917-yilda Jizzaxda tug‘ilgan va uzoq yillar O‘zbekistonning sovet davridagi rahbari sifatida ishlagan.","Uning davrini o‘rganishda adabiy faoliyati bilan birga sovet siyosiy tizimi va iqtisodiy hayotini ham hisobga olish kerak."],
 ["Samarqand, Buxoro va Xiva tarixiy shaharlar sifatida mashhur. Ularning me’moriy obidalari turli asrlarning qurilish usullarini aks ettiradi.","Registon Samarqandda, Ichan qal’a esa Xivada joylashgan. Shaharlarni xaritada ko‘rish ularning geografik o‘rnini tushunishga yordam beradi."],
 ["Toshkent vohasida qadimdan manzilgohlar mavjud bo‘lgan. Arxeologik topilmalar shahar tarixining turli bosqichlarini o‘rganishga yordam beradi.","Shosh va Choch kabi tarixiy nomlar yozma manbalarda uchraydi. Shahar tarixini aniqlashda nomlar va topilmalar birgalikda tekshiriladi."],
 ["Maqbara dafn bilan bog‘liq inshoot, madrasa esa tarixan ta’lim maskani bo‘lgan. Masjid diniy ibodat uchun qurilgan.","Obidalarning g‘ishtlari, koshinlari va yozuvlari qurilish davri hamda hunarmandchilik haqida ma’lumot beradi."],
 ["Jahon yodgorliklari turli jamiyatlarning me’morchilik an’analarini aks ettiradi. Misr piramidalari va Yunonistondagi Parfenon turli vazifalar uchun qurilgan.","Obidalarni davri, materiali va vazifasi bo‘yicha taqqoslash ularning o‘xshash hamda farqli tomonlarini ko‘rsatadi."],
 ["Birinchi jahon urushi 1914–1918-yillarda davom etdi. Uning kelib chiqishida davlatlar o‘rtasidagi raqobat va ittifoqlar tizimi muhim rol o‘ynadi.","Urushdan keyin bir necha imperiya parchalanib, Yevropada yangi davlatlar paydo bo‘ldi. Oddiy aholiga urush katta iqtisodiy va insoniy talafot keltirdi."],
 ["Ikkinchi jahon urushi 1939–1945-yillarda davom etdi. Germaniyaning Polshaga bostirib kirishi Yevropada urush boshlanishiga turtki bo‘ldi.","Urush ko‘plab mamlakatlarni qamrab oldi va millionlab odamlarning hayotiga ta’sir ko‘rsatdi. 1945-yilda BMT tashkil etildi."],
 ["Urush yillarida O‘zbekiston aholisi frontda va front ortida qatnashdi. Korxonalar va qishloq xo‘jaligi urush ehtiyojlariga moslashtirildi.","Respublikaga ko‘plab evakuatsiya qilingan insonlar, jumladan bolalar keltirildi. Mahalliy aholi ularni joylashtirish va qo‘llab-quvvatlashda ishtirok etdi."],
 ["O‘zbekistonliklar urush yillarida mehnat qilib, oziq-ovqat va sanoat mahsulotlari yetkazib berishga hissa qo‘shdi. Ko‘plab oilalar frontdagi yaqinlarini kutdi.","Arxiv xatlari, suratlar va yodgorliklar urush davridagi odamlar hayotini o‘rganishga yordam beradi."],
 ["Yodgorlik ma’lum shaxs, voqea yoki davrni xotirlash uchun yaratilishi mumkin. Uning yozuvi kim yoki nima xotirlanayotganini ko‘rsatadi.","Yodgorlikning qurilgan sanasi u eslatayotgan voqea sanasidan farq qilishi mumkin. Ikki sanani ajratish tarixni aniqroq tushunishga yordam beradi."],
 ["Birlashgan Millatlar Tashkiloti 1945-yilda tuzildi. Uning asosiy maqsadlari xalqaro tinchlik va hamkorlikni rivojlantirishni qamrab oladi.","BMTda davlatlar umumiy masalalarni muhokama qiladi. O‘zbekiston 1992-yil 2-martda tashkilotga a’zo bo‘ldi."],
 ["UNICEF bolalar huquqlari va farovonligini qo‘llab-quvvatlaydigan BMT tashkilotidir. U sog‘liqni saqlash va ta’lim sohalarida ham faoliyat yuritadi.","Bolalar huquqlari to‘g‘risidagi konvensiya 1989-yilda BMT tomonidan qabul qilingan. U bolalarning himoya va ta’limga bo‘lgan huquqlarini belgilaydi."],
 ["O‘zbekiston davlat mustaqilligi 1991-yil 31-avgustda e’lon qilindi. 1-sentabr Mustaqillik kuni sifatida nishonlanadi.","Mustaqillik davlatga o‘z boshqaruvi va tashqi siyosatini belgilash imkonini berdi. 1992-yil 8-dekabrda Konstitutsiya qabul qilindi."],
 ["Iqtisodiyotga sanoat, qishloq xo‘jaligi va xizmatlar kiradi. Mustaqillikdan keyin O‘zbekistonda bozor munosabatlariga o‘tish jarayoni boshlandi.","Bozor iqtisodiyotida narx va ishlab chiqarish talab hamda taklif bilan bog‘liq. Islohotlarning natijalarini turli sohalar ma’lumotlari orqali baholash mumkin."],
 ["Ma’naviy hayotga til, adabiyot, ta’lim va tarixiy xotira kiradi. Mustaqillik yillarida tarixiy merosni o‘rganish va yodgorliklarni asrashga e’tibor kuchaydi.","Muzey va kutubxonalar merosni saqlaydi. Ular yangi avlodning tarixiy bilim olishiga yordam beradi."],
 ["O‘zbekiston 1992-yil 2-martda BMTga a’zo bo‘ldi. Davlatlar bilan diplomatik aloqalar o‘rnatish xalqaro hamkorlikning bir shaklidir.","Savdo, ilm-fan va ta’lim bo‘yicha hamkorlik turli mamlakatlarni bog‘laydi. Xalqaro tashkilotlarda umumiy masalalar muhokama qilinadi."],
 ["Xalqaro xavfsizlik davlatlar o‘rtasida tinchlikni saqlash bilan bog‘liq. Nizolarni muzokara va diplomatiya orqali hal qilish muhimdir.","Atrof-muhit muammolari ham chegaralardan oshib o‘tishi mumkin. Shu sababli davlatlar ekologik masalalarda hamkorlik qiladi."],
 ["Milliy tiklanish tarixiy xotira va madaniy merosni qadrlash bilan bog‘liq. Taraqqiyot uchun ta’lim, ilm-fan va iqtisodiy rivojlanish muhimdir.","Tarixiy obidalarni asrash va ularni o‘rganish merosni keyingi avlodga yetkazishga xizmat qiladi."],
 ["Ta’lim bilim va ko‘nikma beradi. Tarbiya esa mas’uliyat, hurmat va boshqa qadriyatlarning shakllanishiga yordam beradi.","Maktab va oliy ta’limdagi islohotlar bilim olish imkoniyatlarini kengaytirishga qaratilgan."],
 ["XXI asrda raqamli texnologiyalar axborot almashish va ilmiy tadqiqot imkoniyatlarini kengaytirdi. Internet orqali turli manbalardan foydalanish mumkin.","Ilmiy ma’lumotni tekshirish uchun uning muallifi, sanasi va dalillariga e’tibor beriladi."],
 ["Tarixni o‘rganishda yozma, moddiy va og‘zaki manbalar ishlatiladi. Har bir manba o‘tmishning ma’lum jihatini yoritadi.","Vaqt chizig‘ida voqealarni tartiblash, xaritada esa joylarini ko‘rsatish mumkin. Turli dalillarni solishtirish xulosani mustahkamlaydi."]
];
const historyConcepts=[
 [/amir temur/i,"Amir Temur","Amir Temur 1370-yilda Movarounnahrda hokimiyatni qo‘lga oldi. Samarqand davlatning siyosiy va madaniy markaziga aylandi."],
 [/ulug‘bek/i,"Mirzo Ulug‘bek","Mirzo Ulug‘bek XV asrda Samarqanddagi rasadxona va ilmiy muhitni rivojlantirdi. Astronomlar kuzatishlarni hisoblab, yulduzlar jadvalini tuzdilar."],
 [/navoiy/i,"Alisher Navoiy","Alisher Navoiy turkiy va forsiy tillarda ijod qilgan shoir edi. Uning asarlari turkiy adabiy tilning mavqeyini oshirdi."],
 [/bobur/i,"Zahiriddin Bobur","Bobur Movarounnahrdan Hindistonga borib, 1526-yilda u yerda yangi davlatga asos soldi. Boburnomada uning davri va kuzatishlari aks etgan."],
 [/ibn sino/i,"Ibn Sino","Ibn Sino tibbiyot va falsafa sohasida asarlar yozgan. Uning «Tib qonunlari» asari uzoq vaqt tibbiy bilim manbasi bo‘lib xizmat qilgan."],
 [/beruniy/i,"Abu Rayhon Beruniy","Beruniy geografiya, astronomiya va boshqa fanlar bilan shug‘ullangan. U kuzatish hamda hisoblash orqali tabiat hodisalarini o‘rgangan."],
 [/xorazmiy/i,"Muhammad al-Xorazmiy","Al-Xorazmiy matematika tarixida muhim o‘rin tutadi. Uning algebra asarida tenglamalarni yechish usullari bayon etilgan."],
 [/manguberdi/i,"Jaloliddin Manguberdi","Jaloliddin Manguberdi XIII asr boshida Xorazmshohlar davlati hukmdori bo‘lgan. Uning faoliyati mo‘g‘ullar bosqiniga qarshi kurash bilan bog‘liq."],
 [/samarqand/i,"Samarqand","Samarqand Sug‘diyona va keyingi davrlarda savdo hamda madaniyat markazi bo‘lgan. Temuriylar davrida shaharda yirik me’moriy va ilmiy inshootlar qurilgan."],
 [/buxoro/i,"Buxoro","Buxoro tarixan savdo, hunarmandchilik va ilmiy hayot markazlaridan biri bo‘lgan. Shahardagi madrasalar va tarixiy obidalar uning o‘tmishidan dalolat beradi."],
 [/xorazm|xiva/i,"Xorazm","Xorazm Amudaryoning quyi oqimida joylashgan tarixiy vohadir. Sug‘orma dehqonchilik va shaharlar uning xo‘jalik hayotida muhim o‘rin tutgan."],
 [/misr|nil vodiysi/i,"Qadimgi Misr","Nil daryosi vodiysida suv va unumdor tuproq dehqonchilikka imkon bergan. Fir’avnlar hukmronligi davrida davlat boshqaruvi va yirik qurilishlar rivojlangan."],
 [/mesopotamiya|bobil/i,"Mesopotamiya","Mesopotamiya Dajla va Furot daryolari oralig‘idagi tarixiy hududdir. Sug‘orish va shaharlar rivoji bu yerda ilk davlatlarning shakllanishiga yordam bergan."],
 [/yunon|afina/i,"Qadimgi Yunoniston","Qadimgi Yunonistonda polis deb atalgan shahar-davlatlar mavjud edi. Afinada fuqarolarning bir qismi siyosiy qarorlarda ishtirok etgan."],
 [/qadimgi rim|rim imperiyasi/i,"Qadimgi Rim","Rim tarixida respublika va imperiya davrlari bo‘lgan. Davlat kengaygani sari turli xalqlar Rim boshqaruvi bilan bog‘langan."],
 [/jadid/i,"Jadidchilik","Jadidlar yangi usul maktablari va matbuot orqali ta’limni yangilashga intilgan. Ularning faoliyati Turkistonning XX asr boshidagi madaniy hayotiga ta’sir ko‘rsatgan."],
 [/birinchi jahon urushi/i,"Birinchi jahon urushi","Urush 1914–1918-yillarda davom etdi. Davlatlar o‘rtasidagi raqobat va ittifoqlar tizimi uning kengayishiga ta’sir ko‘rsatdi."],
 [/ikkinchi jahon urushi/i,"Ikkinchi jahon urushi","Urush 1939–1945-yillarda davom etdi. U ko‘plab davlatlarni qamrab olib, aholi hayoti va jahon siyosatiga katta ta’sir ko‘rsatdi."],
 [/arxeolog/i,"Arxeologiya","Arxeologiya o‘tmishdagi moddiy izlarni o‘rganadi. Masalan, qazishmada topilgan sopolning qatlami va shakli uning davrini aniqlashga yordam beradi."],
 [/xronolog|yil hisob|taqvim|sana/i,"Vaqt hisobi","Xronologiya voqealarni vaqt bo‘yicha tartiblaydi. Miloddan avvalgi sanalarda kattaroq yil raqami oldinroq keladi."],
 [/manba|hujjat|qo‘lyozma/i,"Tarixiy manba","Yozma manba ma’lumotni matn orqali saqlaydi, moddiy manba esa buyum yoki inshoot bo‘lishi mumkin. Manbaning muallifi va davrini tekshirish xulosani mustahkamlaydi."],
 [/imperiya/i,"Imperiya","Imperiya turli hududlar va xalqlarni bir siyosiy hokimiyat ostida birlashtirgan yirik davlatdir. Markaz bilan chekka hududlar o‘rtasidagi boshqaruv munosabatlari turlicha bo‘lgan."],
 [/mustaqillik|suveren/i,"Mustaqillik","Davlat mustaqilligi uning ichki va tashqi siyosatini o‘zi belgilash huquqini anglatadi. Mustaqillik e’lon qilingach, davlat institutlari va xalqaro aloqalar rivojlanadi."],
 [/mustamlaka/i,"Mustamlakachilik","Mustamlakachilikda bir davlat boshqa hudud ustidan siyosiy yoki iqtisodiy nazorat o‘rnatadi. Bunday nazorat mahalliy aholining boshqaruvi va resurslardan foydalanishiga ta’sir qiladi."],
 [/xonlik|xoqonlik|amirlik|saltanat|davlat/i,"Davlat boshqaruvi","Davlat boshqaruvi hokimiyat, hudud va aholi o‘rtasidagi munosabatlarni tashkil etadi. Soliq va ma’muriy tizimlar hukmdorning hududni boshqarishiga xizmat qilgan."],
 [/savdo|karvon|bozor/i,"Savdo","Savdo mahsulot ayirboshlash orqali hududlarni bog‘laydi. Karvonlar va kemalar bilan tovarlar qatorida bilim hamda madaniy an’analar ham tarqalgan."],
 [/sug‘or|dehqon|qishloq xo‘jaligi/i,"Xo‘jalik","Dehqonchilik oziq-ovqat yetishtirishga tayanadi. Sug‘orish kanallari suvni dalalarga yetkazib, hosil yetishtirish imkonini kengaytiradi."],
 [/sanoat|industrial|fabrika/i,"Sanoatlashuv","Sanoatlashuv ishlab chiqarishda mashina va zavodlarning o‘rnini oshiradi. Bu jarayon ish joylari, shaharlar va transport tizimiga ham ta’sir ko‘rsatadi."],
 [/soliq/i,"Soliq","Soliq davlat xarajatlarini qoplash uchun yig‘iladigan to‘lovdir. Tarixiy davlatlarda uning turi va miqdori davr hamda hududga qarab farqlangan."],
 [/madaniyat|san’at|adabiyot|she’riyat/i,"Madaniyat","Madaniyatga til, adabiyot, san’at va urf-odatlar kiradi. Asar yaratilgan davrni bilish uning mazmunini tushunishga yordam beradi."],
 [/ilm.fan|astronom|rasadxona/i,"Ilmiy kuzatish","Ilmiy kuzatishda hodisalar muntazam qayd etiladi. Astronomlar osmon jismlarining holatini kuzatib, o‘lchovlarni jadvallarga jamlagan."],
 [/ta’lim|madrasa|maktab/i,"Ta’lim","Ta’lim bilim va ko‘nikmalarni avlodlar orasida uzatadi. Maktab va madrasalardagi ta’lim mazmuni tarixiy davrga qarab o‘zgargan."],
 [/inqilob|islohot/i,"Siyosiy o‘zgarish","Islohot mavjud tizimning ayrim qismlarini yangilaydi. Inqilob esa siyosiy yoki ijtimoiy tuzumning keskin o‘zgarishiga olib kelishi mumkin."],
 [/parlament|demokrati|respublika|konstitutsiya/i,"Boshqaruv shakli","Respublikada davlat boshlig‘i odatda meros orqali hokimiyatga kelmaydi. Konstitutsiya davlat tuzilishi va fuqarolarning asosiy huquqlarini belgilovchi huquqiy hujjatdir."],
 [/urush|nizo|mojaro/i,"Tarixiy mojaro","Mojarolar siyosiy, iqtisodiy va ijtimoiy sabablar bilan bog‘liq bo‘lishi mumkin. Ularning oqibatlarini o‘rganishda aholi hayoti va davlatlar munosabatlari ham hisobga olinadi."],
 [/diplomat|tashqi siyosat|xalqaro|hamkorlik/i,"Xalqaro aloqalar","Diplomatiya davlatlar o‘rtasidagi munosabatlarni muzokara va kelishuvlar orqali olib borishdir. Savdo va madaniy almashinuv ham tashqi aloqalarning bir qismi bo‘ladi."],
 [/me’mor|yodgorlik|maqbara/i,"Me’moriy meros","Me’moriy yodgorliklarning shakli va qurilish materiali davr hunarmandchiligi haqida ma’lumot beradi. Madrasa ta’lim, maqbara esa dafn bilan bog‘liq inshootdir."],
 [/aholi|ijtimoiy|jamiyat/i,"Jamiyat","Jamiyatdagi turli guruhlar mehnat, mulk va boshqaruv orqali o‘zaro bog‘langan. Ularning turmush sharoiti bir davrning o‘zida ham farq qilishi mumkin."],
 [/din|islom|e’tiqod/i,"Diniy hayot","Diniy e’tiqodlar jamiyatning urf-odatlari va madaniyatida aks etadi. Tarixchilar diniy matnlar, binolar va boshqa manbalarni ularning davri bilan bog‘lab o‘rganadi."],
 [/globallashuv|integratsiya/i,"Globallashuv","Globallashuv iqtisodiy, axborot va madaniy aloqalarning dunyo miqyosida kengayishidir. Bir hududdagi o‘zgarish boshqa mamlakatlarga ham ta’sir qilishi mumkin."]
];
function guidePages(entry,track,index){
 let expanded=typeof LESSON_EXPANSIONS!=="undefined"&&LESSON_EXPANSIONS[track.id]?.[index];
 if(expanded)return expanded.map((text,i)=>({
  heading:["Asosiy tushuntirish","Sabablar va misollar","Dalillar va xulosa"][i],text
 }));
 if(track.grade===5&&typeof FIFTH_DETAILS!=="undefined"&&FIFTH_DETAILS[index]){
  return FIFTH_DETAILS[index].map((text,i)=>({
   heading:["Asosiy tushuntirish","Sabablar va misollar","Dalillar va xulosa"][i],text
  }));
 }
 let intro=track.grade===5?historyIntroGuides[index]:null;
 let authored=typeof AUTHORED_LESSONS!=="undefined"?AUTHORED_LESSONS[track.id]:null;
 if(authored){
  let row=authored.trim().split("\n")[index]?.split("|");
  if(row?.length===3&&row.every(Boolean))return row.map((text,i)=>({
   heading:["Tarixiy voqea va sharoit","Sabablar va tafsilotlar","Dalillar va xulosa"][i],text
  }));
 }
 let matches=historyConcepts.filter(([re])=>re.test(entry.title)).concat(historyConcepts.filter(([re])=>!re.test(entry.title)&&re.test(entry.note)));
 if(intro)return [
  {heading:"Asosiy tushuntirish",text:intro[0]},
  {heading:"Misol va izoh",text:intro[1]},
  {heading:"Dalillar va xulosa",text:typeof INTRO_DETAILS!=="undefined"?INTRO_DETAILS[index]||entry.note:entry.note}
 ];
 return [
  {heading:"Asosiy voqea va tushunchalar",text:entry.note},
  {heading:matches[0]?.[1]||"Mavzuning davomi",text:matches[0]?.[2]||entry.note},
  {heading:matches[1]?.[1]||"Mavzuni umumlashtirish",text:matches[1]?.[2]||entry.note}
 ];
}
function guideVisual(entry,track,index){
 let labels;
 if(track.grade===5&&index===0)labels=["Markaziy Osiyo","O‘zbekiston","Toshkent"];
 else{
  let years=[...new Set(entry.note.match(/\b\d{3,4}(?=[-–]|-yil)/g)||[])];
  if(years.length>=2)labels=years.slice(0,4).map(y=>y+"-yil");
  else{
   let pages=guidePages(entry,track,index);
   labels=pages.map((p,i)=>i===0?entry.title:p.heading);
  }
 }
 const icons={
  globe:'<path fill="#e0ad5e" d="M7 1h10v2H7zM4 3h16v3H4zM2 6h20v12H2zM4 18h16v3H4zM7 21h10v2H7z"/><path fill="#398e9e" d="M5 5h7v3H8v3H4V7h1zM12 9h8v5h-3v4h-4v-4h-3v-3h2zM7 14h4v4H8v2H6v-4h1z"/>',
  city:'<path fill="#d8a65c" d="M1 20h22v3H1zM3 11h7v9H3zM14 8h7v12h-7zM12 5h11v3H12zM15 2h5v3h-5z"/><path fill="#3e8797" d="M1 9h11v3H1zM5 14h3v3H5zM16 10h3v3h-3zM16 16h3v4h-3z"/>',
  book:'<path fill="#c48e50" d="M1 4h9v2h4V4h9v15h-9v2h-4v-2H1z"/><path fill="#f4d89b" d="M3 5h6v2h3v10H9v-2H3zM15 6h6v9h-6v2h-3V8h3z"/><path fill="#638b92" d="M4 8h5v1H4zM4 11h6v1H4zM15 9h5v1h-5zM15 12h5v1h-5z"/>',
  time:'<path fill="#d7a65c" d="M4 2h16v3H4zM4 19h16v3H4zM6 5h3v3h3v3h3V8h3V5h2v4h-3v3h-3v1h3v3h3v3h-2v-2h-3v-2h-5v2H7v2H5v-3h3v-3h3v-2H8V8H6z"/><path fill="#65bdc1" d="M9 17h7v2H8zM9 6h7v2H9z"/>'
 };
 function icon(label,i){
  if(track.grade===5&&index===0)return ["globe","city","city"][i];
  if(/asr|yil|vaqt|sana|xronolog/i.test(label))return "time";
  if(/shahar|davlat|boshqaruv|me’mor|saroy/i.test(label))return "city";
  if(/dunyo|xalqaro|hudud|xarita/i.test(label))return "globe";
  return "book";
 }
 return '<div class="guide-visual" aria-label="Mavzuning ko‘rgazmali sxemasi">'+labels.map((s,i)=>'<div class="guide-tile" style="--step:'+i+'"><svg viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges">'+icons[icon(s,i)]+'</svg><b>'+esc(s)+'</b></div>').join('')+'</div>';
}
