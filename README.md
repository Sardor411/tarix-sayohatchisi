# Tarix Sayohatchisi

Telegram Mini App uchun original yonlama piksel RPG prototipi.

## O‘yin tartibi

- Klaviaturada A/D yoki strelkalar bilan yuring, Space bilan sakrang.
- Faol fantastik raqibga yaqinlashib F yoki ✦ tugmasi bilan energiya zarbasi yuboring. Telefonda ekrandagi tugmalardan foydalaning.
- Raqib yengilgach mavzu ochiladi. Uni o‘qing va topshiriqni bajaring. Shundan keyin keyingi raqib faollashadi.
- Uch raqibning mavzu bosqichlari yakunlangach 30 ball beriladi, shahar kolleksiyaga qo‘shiladi va teleport ochiladi.
- 5–11-sinflar uchun 12 ta alohida yo‘nalish va taqvim reja bo‘yicha 392 ta mavzu bloki mavjud. Sinf va fan menyusidan yo‘nalishni tanlang.
- Har yo‘nalishning rivoji alohida saqlanadi. Darslik va taqvim reja havolalari [O‘quv yo‘nalishlari](CURRICULUM.md) faylida berilgan. Ayrim mavzularda qisqa izoh o‘rniga darslik havolasi mavjud. PDF sahifalari avtomatik moslashtirilgan va tekshirish talab qiladi.
- Avatar fotosi va o‘yin rivoji qurilmada saqlanadi. Klan reytingi mahalliy namuna. Umumiy reyting uchun server kerak.

## Tekshirish

`node tests/rpg-smoke.cjs` jang, o‘rganish, topshiriq va teleport ketma-ketligini tekshiradi. Rasmlar haqida `ARTWORK.md` faylida yozilgan.

## Telegram bot

`start-bot.ps1` orqali botni ishga tushiring. `.env` ichida `TELEGRAM_BOT_TOKEN` va `WEBAPP_URL` sozlanadi. Tokenni GitHub yoki chatga yubormang. Bot uzluksiz ishlashi uchun alohida worker kerak.

## Nashr

GitHub Pages workflow `web/` papkasini nashr qiladi. Bot jarayoni Pages’da ishlamaydi.
