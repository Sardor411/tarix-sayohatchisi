"""Expand common historical notation for Uzbek speech synthesis."""
import re

ONES = ["", "bir", "ikki", "uch", "to‘rt", "besh", "olti", "yetti", "sakkiz", "to‘qqiz"]
TENS = ["", "o‘n", "yigirma", "o‘ttiz", "qirq", "ellik", "oltmish", "yetmish", "sakson", "to‘qson"]
ORD = {"bir":"birinchi","ikki":"ikkinchi","uch":"uchinchi","to‘rt":"to‘rtinchi",
       "besh":"beshinchi","olti":"oltinchi","yetti":"yettinchi","sakkiz":"sakkizinchi",
       "to‘qqiz":"to‘qqizinchi","o‘n":"o‘ninchi","yigirma":"yigirmanchi","o‘ttiz":"o‘ttizinchi",
       "qirq":"qirqinchi","ellik":"elliginchi","oltmish":"oltmishinchi",
       "yetmish":"yetmishinchi","sakson":"saksoninchi","to‘qson":"to‘qsoninchi",
       "yuz":"yuzinchi","ming":"minginchi"}

def number(n):
    if n == 0: return "nol"
    parts = []
    if n >= 1000:
        parts.append((number(n // 1000) + " " if n // 1000 > 1 else "") + "ming")
        n %= 1000
    if n >= 100:
        parts.append((ONES[n // 100] + " " if n // 100 > 1 else "") + "yuz")
        n %= 100
    if n >= 10: parts.append(TENS[n // 10]); n %= 10
    if n: parts.append(ONES[n])
    return " ".join(parts)

def ordinal(n):
    parts = number(n).split()
    parts[-1] = ORD.get(parts[-1], parts[-1])
    return " ".join(parts)

def roman(s):
    vals = {"I":1,"V":5,"X":10,"L":50,"C":100,"D":500,"M":1000}
    return sum(-vals[c] if i+1<len(s) and vals[c]<vals[s[i+1]] else vals[c] for i,c in enumerate(s))

def for_speech(text):
    expansions = {
        "BMT":"Birlashgan Millatlar Tashkiloti",
        "AQSH":"Amerika Qo‘shma Shtatlari",
        "SSSR":"Sovet Sotsialistik Respublikalari Ittifoqi",
        "ASSR":"Avtonom Sovet Sotsialistik Respublikasi",
        "SSR":"Sovet Sotsialistik Respublikasi",
        "SHHT":"Shanxay hamkorlik tashkiloti",
        "ASEAN":"Janubi-sharqiy Osiyo davlatlari uyushmasi",
    }
    for short, full in expansions.items():
        text = re.sub(r"(?<!\w)"+short+r"(?!\w)", full, text)
    text = re.sub(r"\b([IVXLCDM]+)[–-]([IVXLCDM]+)\s+asr(?:lar(?:da|dagi|ning)?|da|dagi|ning)?\b",
                  lambda m: ordinal(roman(m[1]))+" asrdan "+ordinal(roman(m[2]))+" asrgacha", text)
    text = re.sub(r"\b([IVXLCDM]+)\s+asr", lambda m: ordinal(roman(m[1]))+" asr", text)
    text = re.sub(r"\b(\d{3,4})[–-](\d{3,4})-yil\w*",
                  lambda m: ordinal(int(m[1]))+" yil bilan "+ordinal(int(m[2]))+" yil oralig‘ida", text)
    text = re.sub(r"\b(\d{1,4})-yil(\w*)", lambda m: ordinal(int(m[1]))+" yil"+m[2], text)
    text = re.sub(r"\b(\d{1,4})-(yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|oktabr|noyabr|dekabr)",
                  lambda m: ordinal(int(m[1]))+" "+m[2], text)
    text = re.sub(r"\b\d{1,4}\b", lambda m: number(int(m[0])), text)
    return text.replace("‘", "ʻ").replace("’", "ʻ")
