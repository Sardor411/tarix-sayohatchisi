# Tarix Sayohatchisi

Telegram Mini App uchun original yonlama piksel RPG prototipi.

## O‘yin

- Qahramon klaviatura yoki ekrandagi tugmalar orqali yuradi va sakraydi.
- Tarixiy belgi yonida mavzuning ikki sahifasini o‘qib, uch topshiriq bajariladi.
- Har bir yakunlangan mavzu shahar maketini ochadi va 30 ball beradi.
- Xarita 5–11-sinflar bo‘ylab ketma-ket ochiladi. Hozir 14 ta namuna mavzu bor. Barcha darsliklarning to‘liq mundarijasi hali kiritilmagan.
- Qahramon sahifasida ixtiyoriy suratli avatar tanlash mumkin. Surat qurilmada saqlanadi.
- Klan va reyting hozir mahalliy namuna. Umumiy sinf reytingi uchun server va Telegram foydalanuvchi identifikatsiyasini tekshirish kerak.

## Telegram bot

`start-bot.ps1` skripti orqali botni ishga tushiring. `.env` ichida `TELEGRAM_BOT_TOKEN` va `WEBAPP_URL` sozlanadi. Tokenni GitHub yoki chatga yubormang. Bot uzluksiz ishlashi uchun alohida worker kerak. `/start` Mini App tugmasini ochadi. `/oyin` va `/reyting` botning alohida viktorina funksiyalaridir.

## Nashr

GitHub Pages workflow `web/` papkasini nashr qiladi. O‘yin GitHub Pages orqali ishlaydi. Bot jarayoni Pages’da ishlamaydi.
