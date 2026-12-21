import json
import logging
import os
import random
from pathlib import Path

from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update, WebAppInfo
from telegram.ext import Application, CallbackQueryHandler, CommandHandler, ContextTypes
from dotenv import load_dotenv

load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
DATA_FILE = Path("scores.json")
QUESTIONS = [
    {"q": "Amir Temur qaysi yilda tug‘ilgan?", "options": ["1336", "1405", "1220", "1441"], "answer": 0, "fact": "Amir Temur 1336-yil 9-aprelda Kesh yaqinida tug‘ilgan."},
    {"q": "O‘zbekiston mustaqilligi qachon e’lon qilingan?", "options": ["1990-yil 20-iyun", "1991-yil 31-avgust", "1991-yil 1-sentabr", "1992-yil 8-dekabr"], "answer": 1, "fact": "Mustaqillik 1991-yil 31-avgustda e’lon qilingan; 1-sentabr Mustaqillik kuni."},
    {"q": "Buyuk Ipak yo‘li asosan nimani bog‘lagan?", "options": ["Sharq va G‘arbni", "Shimol va Janubiy Amerikani", "Afrika va Avstraliyani", "Faqat Yevropa shaharlarini"], "answer": 0, "fact": "Buyuk Ipak yo‘li Sharqiy Osiyo, Markaziy Osiyo va Yevropani bog‘lagan savdo yo‘llari tizimi edi."},
    {"q": "Mirzo Ulug‘bek qaysi sohada mashhur olim bo‘lgan?", "options": ["Astronomiya", "Kimyo", "Tibbiyot", "Geologiya"], "answer": 0, "fact": "Ulug‘bek astronomiya rivojiga katta hissa qo‘shgan va Samarqandda rasadxona qurgan."},
    {"q": "Qadimgi Misr hukmdorlari qanday atalgan?", "options": ["Xon", "Fir’avn", "Sulton", "Konsul"], "answer": 1, "fact": "Qadimgi Misr podshohlari fir’avn deb atalgan."},
    {"q": "Jaloliddin Manguberdi kimlarga qarshi kurashgan?", "options": ["Mo‘g‘ullarga", "Rimliklarga", "Salibchilarga", "Yunonlarga"], "answer": 0, "fact": "Xorazmshoh Jaloliddin Manguberdi mo‘g‘ul istilosiga qarshi mardonavor kurashgan."},
    {"q": "Samarqanddagi Registon majmuasi nechta madrasadan iborat?", "options": ["Ikki", "Uch", "To‘rt", "Besh"], "answer": 1, "fact": "Registon ansambli Ulug‘bek, Sherdor va Tillakori madrasalaridan tashkil topgan."},
    {"q": "Zahiriddin Muhammad Bobur qaysi sulolaga asos solgan?", "options": ["Temuriylar", "Boburiylar", "Somoniylar", "Qoraxoniylar"], "answer": 1, "fact": "Bobur Hindistonda Boburiylar (Mug‘allar) davlatiga asos solgan."},
]


def load_scores():
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def save_scores(scores):
    DATA_FILE.write_text(json.dumps(scores, ensure_ascii=False, indent=2), encoding="utf-8")


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    url = os.getenv("WEBAPP_URL")
    keyboard = None
    if url:
        keyboard = InlineKeyboardMarkup([[InlineKeyboardButton("🧭 Sayohatni boshlash", web_app=WebAppInfo(url=url))]])
    message = ("🧭 *Tarix Sayohatchisi*\n\n"
               "5-sinfdan 11-sinfgacha tarixiy manzillarni o‘rganing, animatsiyali ma’lumotlarni ko‘ring va turli topshiriqlarni bajaring.\n\n"
               + ("O‘yinni ochish uchun tugmani bosing." if url else "Mini-ilovani ulash uchun WEBAPP_URL manzilini sozlang."))
    await update.message.reply_text(message, parse_mode="Markdown", reply_markup=keyboard)


async def game(update: Update, context: ContextTypes.DEFAULT_TYPE):
    question = random.choice(QUESTIONS)
    context.user_data["question"] = question
    buttons = [[InlineKeyboardButton(text, callback_data=f"answer:{i}")] for i, text in enumerate(question["options"])]
    await update.message.reply_text(f"📜 {question['q']}", reply_markup=InlineKeyboardMarkup(buttons))


async def answer(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()
    question = context.user_data.get("question")
    if not question:
        await query.edit_message_text("Yangi savol olish uchun /oyin buyrug‘ini bosing.")
        return
    chosen = int(query.data.split(":")[1])
    user = query.from_user
    scores = load_scores()
    key = str(user.id)
    player = scores.setdefault(key, {"name": user.full_name, "points": 0})
    player["name"] = user.full_name
    if chosen == question["answer"]:
        player["points"] += 1
        result = f"✅ To‘g‘ri! +1 ochko. Jami: {player['points']}\n\n💡 {question['fact']}"
    else:
        correct = question["options"][question["answer"]]
        result = f"❌ To‘g‘ri javob: {correct}\n\n💡 {question['fact']}"
    save_scores(scores)
    context.user_data.pop("question", None)
    await query.edit_message_text(result + "\n\nYana o‘ynash: /oyin")


async def leaderboard(update: Update, context: ContextTypes.DEFAULT_TYPE):
    scores = load_scores()
    if not scores:
        await update.message.reply_text("Hali reyting bo‘sh. Birinchi bo‘lib /oyin o‘ynang!")
        return
    top = sorted(scores.values(), key=lambda p: p["points"], reverse=True)[:10]
    lines = ["🏆 *Eng bilimdonlar:*"]
    lines.extend(f"{i}. {p['name']} — {p['points']} ochko" for i, p in enumerate(top, 1))
    await update.message.reply_text("\n".join(lines), parse_mode="Markdown")


def main():
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    if not token:
        raise SystemExit("TELEGRAM_BOT_TOKEN muhit o‘zgaruvchisini belgilang (.env.example fayliga qarang).")
    app = Application.builder().token(token).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("oyin", game))
    app.add_handler(CommandHandler("reyting", leaderboard))
    app.add_handler(CallbackQueryHandler(answer, pattern=r"^answer:\d+$"))
    app.run_polling()


if __name__ == "__main__":
    main()





