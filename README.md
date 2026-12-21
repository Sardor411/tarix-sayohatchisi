# Tarix Sayohatchisi

Telegram mini-ilova prototipi: 5–11-sinf yo‘nalishlari, 3D sayohat xaritasi, avatar tanlash va mavzu oxiridagi topshiriqlar.

## Botni ishga tushirish

1. `.env.example` faylidan `.env` nusxa oling.
2. `.env` ichida `TELEGRAM_BOT_TOKEN=` qatoriga BotFather tokenini, `WEBAPP_URL=` qatoriga `web/` papkasi joylangan HTTPS manzilini kiriting. Token chatga yuborilmaydi; `.env` Git’dan yashirilgan.
3. PowerShell’da `./start-bot.ps1` ishga tushiring. Skript virtual muhitni yaratib, paketlarni o‘rnatadi va botni ishga tushiradi.
4. Telegram’da botni ochib `/start` yuboring.

Telegram Mini App uchun ochiq HTTPS manzili shart. Bot kompyuter yoqilgan va internetga ulangan paytda ishlaydi. Doimiy ishlashi uchun botni serverga joylang; `Procfile` worker start buyrug‘ini beradi.

## Demo

`web/3d-demo.html` — yurish boshqaruvi, mavzu o‘qish bosqichlari, yakuniy topshiriqlar va suratli avatarli 3D ko‘rinishli namuna.


## GitHub Pages

`.github/workflows/pages.yml` GitHub Actions orqali `web/` papkasini Pages’ga nashr qiladi. Loyihani GitHub repoga push qiling, so‘ng repoda **Settings → Pages → Build and deployment → Source → GitHub Actions** ni tanlang. Keyingi pushlar saytni yangilaydi. Odatdagi loyiha manzili `https://GITHUB_USERNAME.github.io/REPOSITORY_NAME/` ko‘rinishida bo‘ladi.

Bu workflow faqat mini-ilovani nashr qiladi. Bot jarayoni uzluksiz ishlashi uchun alohida worker server kerak; GitHub Pages botni ishga tushirmaydi. Bot tokenini faqat bot worker xizmatining maxfiy environment variable’iga kiriting, GitHub kodiga yoki Pages’ga emas.

O‘yin namunasi endi uch yo‘lakli yugurish mexanikasiga ega: mavzu darvozasini tutish, ma’lumotni o‘rganish, topshiriqlardan ball olish va shahar maketini ochish. Klan reytingi demo rejimida brauzerda saqlanadi.
