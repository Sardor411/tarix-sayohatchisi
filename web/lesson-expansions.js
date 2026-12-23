"use strict";
// Original teaching passages. Index keys follow the annual plan.
const LESSON_EXPANSIONS={
 "5-sinf-tarixdan-hikoyalar":{0:[
  "Vatan so‘zi arab tilidan kirgan bo‘lib, ona yurt ma’nosini anglatadi. Inson uchun Vatan tug‘ilib o‘sgan joyi, oilasi va yaqinlari bilan bog‘liq. Mahalla, qishloq yoki shahar ham shu bog‘liqlikning bir qismidir. Ajdodlar yashagan joylar, ularning mehnati va xotiralari bizga o‘tmish bilan aloqamizni tushunishga yordam beradi.",
  "O‘zbekiston Markaziy Osiyoda joylashgan. Bu hudud tarix davomida turli xalqlar va madaniyatlar uchrashgan maskan bo‘lgan. Tarixiy manbalarda Turon, Movarounnahr va Turkiston kabi nomlar uchraydi. Ularning ma’nosi va hududiy chegaralari davrga qarab o‘zgargan. Shuning uchun eski xaritani bugungi davlat chegaralari bilan solishtirganda davrni ham hisobga olish kerak.",
  "Vatan tarixini bilish uchun obidalar, buyumlar, yozma hujjatlar va og‘zaki xotiralarni o‘rganamiz. Masalan, Samarqanddagi tarixiy binolar ajdodlarimizning qurilish va bezak san’ati haqida dalil beradi. Olimlar va ijodkorlarning merosi ilm-fan hamda madaniyat qanday rivojlanganini ko‘rsatadi. Tarixiy xotirani saqlash o‘tmishdagi tajribadan saboq olishga yordam beradi. Darsda atamalarni tushunish, rasmlarni kuzatish va savollarga javob berish orqali shu bilimlarni mustahkamlaymiz."
 ],1:[
  "Tarix insonlarning o‘tmishdagi hayotini o‘rganadi. Tarixchilar odamlar qayerda yashagani, qanday mehnat qilgani va jamiyat qanday o‘zgargani haqidagi savollarga javob izlaydi. Voqeaning vaqti, joyi va ishtirokchilarini aniqlash voqealar orasidagi bog‘liqlikni ko‘rishga yordam beradi.",
  "Tarixiy manbalar moddiy va yozma turlarga ajratiladi. Qadimgi turarjoy qoldig‘i, sopol idish yoki tanga moddiy manbaga misol. Qo‘lyozma va arxiv hujjati yozma manbalar hisoblanadi. Arxeologlar topilmalarni qayerdan va qaysi qatlamdan topilganiga qarab ham o‘rganadilar.",
  "Yozma manbaning muallifi, yaratilgan vaqti va maqsadi muhim. O‘zbekistonning qadimgi tarixiga oid ma’lumotlar Avestoda va boshqa qadimiy yozuvlarda uchraydi. Yunon, Rim va Xitoy mualliflarining asarlari ham mintaqa tarixini o‘rganishda ishlatiladi. Bir necha manbani solishtirish orqali tarixchi dalillarni tekshiradi. Arxiv esa hujjatlar saqlanadigan muassasa yoki hujjatlar majmuasi bo‘lishi mumkin."
 ]},
 "6-sinf-qadimgi-dunyo-tarixi":{0:[
  "Qadimgi dunyo tarixida insoniyatning dastlabki jamiyatlari va qadimgi davlatlarning shakllanishini o‘rganamiz. Bu tarix minglab yillarni qamrab oladi. Qadimgi odamlar hayoti haqida ko‘pincha arxeologik topilmalar orqali bilamiz.",
  "Turli hududlarda daryolar, iqlim va tabiiy resurslar odamlarning turmushiga ta’sir qilgan. Dehqonchilik rivojlangach, doimiy manzilgohlar kengaygan. Ayrim joylarda shaharlar va boshqaruv tizimlari shakllangan.",
  "Qadimgi Misr, Mesopotamiya, Hindiston, Xitoy va Markaziy Osiyo tarixini solishtirganda umumiy va farqli jihatlarni izlaymiz. Darslikdagi xarita hududlarning joylashuvini, vaqt chizig‘i esa voqealar ketma-ketligini ko‘rsatadi. Yozma manbalar va moddiy topilmalarni birga o‘rganish tarixiy tasavvurni kengaytiradi."
 ]},
 "7-sinf-jahon-tarixi":{0:[
  "German qabilalari Rim imperiyasining shimoliy chegaralariga yaqin hududlarda yashagan. Ularning orasida dehqonchilik, chorvachilik va hunarmandchilik keng tarqalgan. Qabilalar o‘z urf-odatlari va diniy e’tiqodlariga ega bo‘lgan.",
  "Rim bilan aloqalar savdo, harbiy xizmat va chegaralardagi ziddiyatlar orqali kechgan. Xalqlarning ko‘chishi davrida qabilalar yangi yerlarga siljigan. Ayrim qabilalar birlashib, yirik ittifoqlar tuzgan.",
  "Rim imperiyasining sharqiy va g‘arbiy qismlarga bo‘linishi siyosiy boshqaruvni o‘zgartirdi. G‘arbiy qismda ichki inqiroz va tashqi bosim kuchaydi. 476-yil G‘arbiy Rim imperiyasi tarixining yakuniy sanasi sifatida olinadi. Keyinchalik uning sobiq hududlarida german qirolliklari shakllandi."
 ]},
 "7-sinf-ozbekiston-tarixi":{0:[
  "Turon va unga tutash hududlarda yashagan xalqlar boy ilmiy va madaniy meros yaratgan. Bu meros yozma asarlar, me’moriy obidalar, hunarmandchilik va og‘zaki ijod orqali saqlangan. Tarixni o‘rganishda ushbu merosning qanday sharoitda paydo bo‘lganiga e’tibor beramiz.",
  "Markaziy Osiyoning savdo yo‘llari turli xalqlar o‘rtasidagi aloqalarni kuchaytirgan. Shaharlar savdo bilan birga ta’lim va madaniyat markazlariga aylangan. Bilim almashinuvi ilmiy an’analar rivojiga yordam bergan.",
  "Imom Buxoriy va Imom Termiziy diniy ilmlar tarixida, Muhammad al-Xorazmiy esa matematika tarixida muhim o‘rin tutadi. Mirzo Ulug‘bekning ilmiy faoliyati astronomiya bilan bog‘liq. Ularning merosini o‘rganishda har bir olim yashagan davr va ilmiy yo‘nalishni ajratish kerak."
 ]},
 "8-sinf-jahon-tarixi":{0:[
  "O‘rta asrlarda Fransiya hududida yirik feodallarning ta’siri kuchli edi. Qirolning amaliy hokimiyati dastlab uning bevosita yerlarida kengroq bo‘lgan. Hududni birlashtirish uchun qirollar o‘z boshqaruvini mustahkamlashga intildilar.",
  "Lyudovik VI davridan boshlangan markazlashuv jarayonida qirol hokimiyati asta-sekin kengaydi. Shaharlar va savdo rivoji qirolga moliyaviy tayanch bo‘ldi. Qirol bilan mahalliy zodagonlar o‘rtasidagi munosabatlar bu jarayonga ta’sir ko‘rsatdi.",
  "1302-yilda Filipp IV General shtatlarni chaqirdi. Yig‘inda ruhoniylar, zodagonlar va uchinchi tabaqa vakillari qatnashdi. Qirol o‘z siyosatini qo‘llab-quvvatlash uchun tabaqalar fikriga tayandi. General shtatlar chaqirilishi Fransiyada tabaqaviy monarxiya shakllanishining muhim belgisi bo‘ldi."
 ]},
 "8-sinf-ozbekiston-tarixi":{0:[
  "XIII asr boshlarida Xorazmshohlar davlati Markaziy Osiyodagi yirik siyosiy kuch edi. Uning tarkibida turli hududlar va shaharlar mavjud bo‘lgan. Davlatning iqtisodiy hayotida dehqonchilik, hunarmandchilik va savdo muhim o‘rin tutgan.",
  "Hududning kengayishi boshqaruvni murakkablashtirgan. Saroydagi raqobat va mahalliy hokimlarning mavqei siyosiy barqarorlikka ta’sir qilgan. Voqealarni tushunishda ichki siyosiy vaziyat bilan tashqi aloqalarni birga ko‘rib chiqamiz.",
  "Mo‘g‘ullar davlati bilan munosabatlarning keskinlashuvi keyingi voqealarga olib keldi. Tarixiy manbalar voqealarni turli nuqtayi nazardan tasvirlashi mumkin. Xorazmshohlar davlati tarixini o‘rganishda shaharlar, hukmdorlar va savdo yo‘llarining o‘rnini xaritada aniqlash foydali."
 ]},
 "9-sinf-jahon-tarixi":{0:[
  "XV–XVI asrlarda yevropalik dengizchilar Osiyoga yangi dengiz yo‘llarini izladilar. Savdo mahsulotlariga talab va dengizchilikdagi o‘zgarishlar bu izlanishlarga turtki berdi. Portugaliya va Ispaniya dengiz ekspeditsiyalarida faol qatnashdi.",
  "Xristofor Kolumb 1492-yilda Atlantika okeani orqali Karib dengizi hududiga yetib bordi. Vasko da Gama 1498-yilda Hindistonga dengiz yo‘li orqali yetib keldi. Bu yo‘nalishlar Yevropa savdosining geografiyasini o‘zgartirdi.",
  "Yevropa davlatlari dengiz ortidagi hududlarda mustamlakalar va savdo nazoratini o‘rnatdi. Mahalliy xalqlar siyosiy va iqtisodiy bosimga duch keldi. Mustamlaka tizimi boyliklarning taqsimlanishiga, aholi hayotiga va madaniy aloqalarga katta ta’sir ko‘rsatdi."
 ]},
 "9-sinf-ozbekiston-tarixi":{0:[
  "XV asr oxiri va XVI asr boshlarida Movarounnahrda Temuriylar hokimiyati zaiflashib borardi. Turli hukmdorlar siyosiy ustunlik uchun raqobatlashgan. Qipchoq dashtidagi siyosiy jarayonlar ham mintaqa tarixiga ta’sir qilgan.",
  "Muhammad Shayboniyxon Movarounnahrda hokimiyatni egallashga intildi. Zahiriddin Muhammad Bobur Samarqand uchun kurashda qatnashdi. Bu voqealarni tushunish uchun Farg‘ona, Samarqand va dasht hududlarini xaritada ko‘rish muhim.",
  "Shayboniylar hokimiyatining qaror topishi siyosiy boshqaruvda yangi davrni boshlab berdi. Sulolalar almashuvi shaharlarning savdo va madaniy hayotiga ham ta’sir ko‘rsatdi. Tarixchilar yozma manbalarni solishtirib, voqealar tartibini va sabablarini aniqlaydilar."
 ]},
 "10-sinf-jahon-tarixi":{0:[
  "XIX asr oxiri va XX asr boshlarida sanoat ishlab chiqarishi tez kengaydi. Elektr energiyasi, kimyo sanoati va yangi transport texnologiyalari ishlab chiqarishga kirib keldi. Bu jarayon industrial jamiyatning shakllanishi bilan bog‘liq.",
  "Yirik korxonalar ishchi kuchiga talabni oshirdi. Shahar aholisi ko‘payib, uy-joy, transport va sanitariya masalalari dolzarb bo‘ldi. Ishchilar o‘z mehnat sharoitlarini yaxshilash uchun uyushmalar tuzdilar.",
  "Sanoatning rivojlanish sur’ati mamlakatlar orasida farq qilgan. Yangi iqtisodiy imkoniyatlar xalqaro savdo va raqobatga ta’sir ko‘rsatdi. Davrni baholashda texnik yutuqlar bilan birga ijtimoiy o‘zgarishlarni ham hisobga olish kerak."
 ]},
 "10-sinf-ozbekiston-tarixi":{0:[
  "XIX asr o‘rtalarida Markaziy Osiyoda Buxoro amirligi, Qo‘qon va Xiva xonliklari mavjud edi. Ularning siyosiy boshqaruvi va hududlari bir-biridan farqlangan. Aholining katta qismi dehqonchilik, hunarmandchilik va savdo bilan shug‘ullangan.",
  "Vohalarda sug‘orish dehqonchilik uchun muhim bo‘lgan. Shahar bozorlarida mahalliy va tashqi savdo mahsulotlari almashilgan. Soliqlar va mahalliy boshqaruv tartibi aholining kundalik hayotiga ta’sir qilgan.",
  "Rossiya imperiyasining mintaqaga qiziqishi siyosiy va iqtisodiy omillar bilan bog‘liq edi. Xonliklar o‘rtasidagi munosabatlar ham tashqi bosim sharoitini murakkablashtirdi. Keyingi mavzularda shu sharoitning mustamlakachilik jarayoniga ta’sirini ko‘rib chiqamiz."
 ]},
 "11-sinf-jahon-tarixi":{0:[
  "XX asr oxirida ikki qutbli xalqaro tizim o‘zgara boshladi. Sharqiy Yevropadagi siyosiy o‘zgarishlar va 1991-yilda SSSRning parchalanishi yangi davlatlararo munosabatlarni shakllantirdi.",
  "Davlatlar iqtisodiy hamkorlik, xavfsizlik va mintaqaviy aloqalarda yangi yo‘llarni izladilar. Yevropa integratsiyasi chuqurlashdi. Osiyodagi ayrim mamlakatlarning tez o‘sishi jahon iqtisodiyotidagi kuchlar nisbatiga ta’sir qildi.",
  "Globallashuv savdo, axborot va madaniy almashinuvning kengayishini bildiradi. Bunday aloqalar imkoniyatlar bilan birga iqtisodiy va ekologik muammolarni ham umumiy muhokamaga olib chiqadi. Xalqaro munosabatlarni o‘rganishda davlatlar va xalqaro tashkilotlarning rolini ajratamiz."
 ]},
 "11-sinf-ozbekiston-tarixi":{0:[
  "1991-yil avgustida SSSRda yuz bergan siyosiy inqiroz O‘zbekistonning mustaqillik sari yo‘lida muhim burilish bo‘ldi. O‘zbekiston Oliy Kengashi 31-avgust kuni davlat mustaqilligini e’lon qildi. 1-sentabr Mustaqillik kuni deb belgilandi.",
  "Mustaqillik davlatning ichki va tashqi siyosatini mustaqil yuritish imkonini berdi. Yangi davlat institutlari va huquqiy asoslarni shakllantirish zarur edi. Davlat ramzlari va Konstitutsiya suveren davlatchilikning muhim belgilariga aylandi.",
  "O‘zbekiston 1992-yil 2-martda BMTga a’zo bo‘ldi. Shu yili 8-dekabrda Konstitutsiya qabul qilindi. Bu voqealarni vaqt chizig‘iga joylashtirib, mustaqillik e’lon qilinishi bilan keyingi davlat qurilishi jarayonlari orasidagi bog‘liqlikni ko‘rish mumkin."
 ]}
};
