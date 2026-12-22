# Tarix Sayohatchisi

Telegram Mini App uchun original yonlama piksel RPG prototipi.

## O‘yin

- Qahramon klaviatura yoki ekrandagi tugmalar orqali yuradi, sakraydi va platformalarga chiqadi.
- Tarixiy belgida mavzuning ikki sahifasi o‘qilib, uch topshiriq bajariladi.
- Har bir yakunlangan mavzu shahar maketini ochadi va 30 ball beradi.
- Topshiriqlar tugagach teleport darvozasi faollashadi. Teleport tugmasi qahramonni darvozaga olib boradi va keyingi shaharga o‘tkazadi.
- Xarita 5–11-sinflar bo‘ylab ketma-ket ochiladi. Hozir 14 ta namuna mavzu va uchta original manzara mavjud. Barcha darsliklarning to‘liq mundarijasi hali kiritilmagan.
- Qahramon sahifasida ixtiyoriy suratli avatar tanlash mumkin. Surat qurilmada saqlanadi.
- Klan va reyting hozir mahalliy namuna. Umumiy sinf reytingi uchun server va Telegram foydalanuvchi identifikatsiyasini tekshirish kerak.

## Tekshirish

`node tests/rpg-smoke.cjs` buyrug‘i mavzu rivoji, yopiq darvoza va teleport jarayonini tekshiradi. Rasmlar haqida `ARTWORK.md` faylida yozilgan.

## Telegram bot

`start-bot.ps1` skripti orqali botni ishga tushiring. `.env` ichida `TELEGRAM_BOT_TOKEN` va `WEBAPP_URL` sozlanadi. Tokenni GitHub yoki chatga yubormang. Bot uzluksiz ishlashi uchun alohida worker kerak. `/start` Mini App tugmasini ochadi. `/oyin` va `/reyting` botning alohida viktorina funksiyalaridir.

## Nashr

GitHub Pages workflow `web/` papkasini nashr qiladi. Bot jarayoni Pages’da ishlamaydi.

## Raqiblar

Har bir shaharda ikkita fantastik ruh va bitta qo‘riqchi bor. Mavzuni o‘qib, uch topshiriqni to‘g‘ri bajarish ularni ketma-ket yengadi. Qisman bajarilgan topshiriqlar qurilmada saqlanadi. Barcha raqiblar yengilgach teleport ochiladi.
