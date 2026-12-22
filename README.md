# Tarix Sayohatchisi

Telegram Mini App uchun original yonlama piksel RPG prototipi.

## O‘yin tartibi

- Klaviaturada A/D yoki strelkalar bilan yuring, Space bilan sakrang.
- Tarixchi, arxivchi va muzeyshunos bilan E tugmasi orqali suhbatlashing. Telefonda NPC ustiga yoki «Keyingi NPC» tugmasiga bosing.
- Uchala NPC mavzuni tushuntiradi. Ko‘rgazmali sxemalarni ko‘rib chiqqach topshiriqlar ochiladi. Uch topshiriq tugagach daraja oshadi va 30 ball beriladi.
- NPC izohlari o‘zbekcha neyron ovozlarda o‘qiladi. Tarixchi va muzeyshunos uchun ovoz balandligi hamda sur’ati farqlangan. Arxivchi boshqa neyron ovozdan foydalanadi. Suhbat oynasida pauza, qayta eshitish va ovozni o‘chirish tugmalari bor. Brauzer avtomatik ijroni cheklasa, «Eshitish» tugmasini bosing.
- Missiya yakunida shahar ochiladi, uning binosi maketi kolleksiyaga qo‘shiladi. Keyingi shaharga teleport orqali o‘ting.
- Tarixiy binolar uslubiy tasvirlangan. Joy nomi mos kelmagan mavzular uchun virtual ko‘rgazma zali yaratiladi.
- 5–11-sinflar uchun 12 ta alohida yo‘nalish va taqvim reja bo‘yicha 392 ta mavzu bloki mavjud. Sinf va fan menyusidan yo‘nalishni tanlang.
- Har yo‘nalishning rivoji alohida saqlanadi. NPC’lar mavzuni o‘yin ichida tushuntiradi va topshiriqlar shu izohlarga tayanadi. O‘yinda darslikni ochish havolalari yo‘q. Manbalar [O‘quv yo‘nalishlari](CURRICULUM.md) faylida saqlanadi.
- Avatar fotosi va o‘yin rivoji qurilmada saqlanadi. Klan reytingi mahalliy namuna. Umumiy reyting uchun server kerak.

## Tekshirish

`node tests/rpg-smoke.cjs` NPC suhbatlari, topshiriqlar, mukofot va teleport ketma-ketligini tekshiradi. Rasmlar haqida `ARTWORK.md` faylida yozilgan.

`node tests/voice-smoke.cjs` audio fayllar va ijro tugmalarini tekshiradi. `node tests/lesson-content.cjs` mavzular soni va uch qismli izohlarni tekshiradi. Ovoz matnlari yangilanganda `scripts/build-lesson-audio.py` orqali tegishli audiolar qayta yaratiladi. Buning uchun Python, Node.js va `edge-tts` kerak.

## Telegram bot

`start-bot.ps1` orqali botni ishga tushiring. `.env` ichida `TELEGRAM_BOT_TOKEN` va `WEBAPP_URL` sozlanadi. Tokenni GitHub yoki chatga yubormang. Bot uzluksiz ishlashi uchun alohida worker kerak.

## Nashr

GitHub Pages workflow `web/` papkasini nashr qiladi. Bot jarayoni Pages’da ishlamaydi.
