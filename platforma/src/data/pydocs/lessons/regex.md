**Regular ifoda** (regex) — matn andozasini tavsiflovchi kichik til. U log fayllarni tahlil qilish, kiritilgan ma'lumotni tekshirish va matnni almashtirishda ishlatiladi. Python'da buning uchun `re` moduli bor.

Regex kuchli, lekin o'qilishi qiyin. Avval oddiyroq yo'lni ko'ring: `in`, `split()`, `startswith()` yetarli bo'lsa, regex kerak emas.

```python run
import re

andoza = re.compile(r"\[(on|off)\]")
print(andoza.search("Mono: Playback 65 [75%] [-16.50dB] [on]"))
print(andoza.search("Bu yerda yo'q"))
```

`re.compile` andozani bir marta tayyorlaydi. Andoza `r"..."` — xom matn ko'rinishida yoziladi, aks holda `\b` kabi belgilarni Python o'zicha talqin qiladi.

## Murakkab andozani o'qish

`^(From|To|Cc).*?python-list@python\.org` andozasini qismlarga ajratamiz:

| Qism | Ma'nosi |
| --- | --- |
| `^` | satr boshi |
| `(From\|To\|Cc)` | uch so'zdan biri, `\|` — "yoki" |
| `.*?` | yangi satrdan boshqa istalgan belgilar, iloji boricha **kam** |
| `python-list@python\.org` | aniq matn, `\.` — nuqtaning o'zi |

```python run
import re

andoza = re.compile(r"^(From|To|Cc).*?python-list@python\.org")
for satr in ["From: python-list@python.org", "To: !asp]<,.   python-list@python.org", "Bcc: python-list@python.org"]:
    print(bool(andoza.search(satr)), satr)
```

## Belgilar

| Belgi | Ma'nosi |
| --- | --- |
| `.` | yangi satrdan boshqa istalgan belgi |
| `\d` `\w` `\s` | raqam; harf, raqam yoki `_`; bo'sh joy |
| `\D` `\W` `\S` | ularning teskarisi |
| `[abc]` `[a-z]` `[^0-9]` | ro'yxatdan biri; oraliq; ro'yxatdan tashqari |
| `^` `$` `\b` | matn boshi; oxiri; so'z chegarasi |
| `*` `+` `?` | 0 va ko'p; 1 va ko'p; 0 yoki 1 |
| `{3}` `{2,4}` | aynan 3; 2 dan 4 gacha |

Python 3 da `\d` va `\w` Unicode bilan ishlaydi: `\w` kirill va boshqa yozuv harflarini ham oladi. Faqat ASCII kerak bo'lsa, `re.ASCII` bayrog'i yoki `[0-9]` yoziladi.

## Funksiyalar

| Funksiya | Vazifasi |
| --- | --- |
| `re.search(p, s)` | istalgan joydan birinchi moslik |
| `re.match(p, s)` | faqat matn **boshidan** |
| `re.fullmatch(p, s)` | matn **to'liq** mos kelishi kerak |
| `re.findall(p, s)` | barcha mosliklar ro'yxati |
| `re.finditer(p, s)` | barcha mosliklar, `Match` obyektlari bilan |
| `re.sub(p, r, s)` | almashtirish |
| `re.split(p, s)` | andoza bo'yicha bo'lish |

```python run
import re

s = "Buyurtma 4821, summa 150000, sana 2026-09-01"
m = re.search(r"\d+", s)
print(m.group(), m.span())
print(re.findall(r"\d+", s))
print(re.match(r"\d+", s), re.fullmatch(r"\d+", "4821") is not None)
print(re.split(r"\s*[,;]\s*", "a , b;c,  d"))
```

`search` va `match` topilmasa `None` qaytaradi. `.group()` ni chaqirishdan oldin buni tekshiring.

## Guruhlar

Qavs moslikning qismini ajratadi. `(?P<nom>...)` guruhga nom beradi, `(?:...)` esa faqat guruhlaydi va natijaga kirmaydi:

```python run
import re

andoza = re.compile(r"(?P<vaqt>\d{2}:\d{2}) (?P<daraja>INFO|ERROR) (?P<matn>.+)")
jurnal = ["08:15 INFO tizim yoqildi", "08:17 ERROR disk to'ldi", "tushunarsiz satr"]
for satr in jurnal:
    if m := andoza.fullmatch(satr):
        print(m["vaqt"], m["daraja"], "|", m["matn"])
    else:
        print("mos emas:", satr)

print(re.findall(r"(\w+)=(\d+)", "a=1, b=22"))      # guruh bo'lsa, tuple qaytadi
```

## Almashtirish

O'rniga qo'yiladigan matnda `\1` yoki `\g<nom>` guruhga murojaat qiladi. Matn o'rniga funksiya ham berish mumkin:

```python run
import re

print(re.sub(r"(\d{4})-(\d{2})-(\d{2})", r"\3.\2.\1", "Sana: 2026-09-01"))
print(re.sub(r"\d(?=\d{4})", "*", "8600123412341234"))
print(re.sub(r"\d+", lambda m: str(int(m.group()) * 2), "3 ta olma, 10 ta nok"))
```

## Ochko'z va kamtar moslik

`*` va `+` iloji boricha **ko'p** belgi oladi. Orqasidagi `?` ularni kamtar qiladi:

```python run
import re

html = "<b>bir</b> va <b>ikki</b>"
print(re.findall(r"<b>.*</b>", html))
print(re.findall(r"<b>(.*?)</b>", html))
```

> HTML va JSON'ni regex bilan tahlil qilmang: ular ichma-ich tuzilgan. Buning uchun `html.parser`, BeautifulSoup va `json` bor.

## Oldinga va orqaga qarash

Bu tekshiruvlar belgini "yemaydi", faqat yonidagi matnni shart qilib qo'yadi:

| Yozuv | Ma'nosi |
| --- | --- |
| `(?=...)` `(?!...)` | keyin shu bor; keyin shu yo'q |
| `(?<=...)` `(?<!...)` | oldin shu bor; oldin shu yo'q |

```python run
import re

print(re.findall(r"(?<=\$)\d+", "narxi $25, soni 40, chegirma $5"))
kuchli = re.compile(r"(?=.*[A-Z])(?=.*\d).{8,}")
print([bool(kuchli.fullmatch(p)) for p in ["parol123", "Parol123", "Pa1"]])
```

## Bayroqlar

`re.VERBOSE` andozani izohlar bilan bir necha satrga yozish imkonini beradi:

```python run
import re

telefon = re.compile(r"""
    \+998 \s?            # mamlakat kodi
    \(? (\d{2}) \)? \s?  # operator
    (\d{3}) -? (\d{2}) -? (\d{2})
""", re.VERBOSE)
print(telefon.fullmatch("+998 (90) 123-45-67").groups())
print(re.findall(r"^python", "Python\npython", re.IGNORECASE | re.MULTILINE))
```

## Unumdorlik xavfi

`(a+)+$` kabi ichma-ich takrorlar uzun mos kelmaydigan matnda variantlarni eksponensial tarzda sinab chiqadi va dasturni qotirib qo'yadi (ReDoS). Tashqaridan kelgan matnga murakkab andoza qo'llashdan oldin uzunligini cheklang.
--- task
Email manzilni tekshiradigan `andoza` yozing. To'g'ri manzil: `@` dan oldin harf, raqam, nuqta, `_` yoki `-`; undan keyin domen, nuqta va kamida 2 ta harf. Butun matn mos kelishi kerak.
--- starter
import re

andoza = r""

def tekshir(email):
    if re.search(andoza, email):
        print(email, "- to'g'ri")
    else:
        print(email, "- noto'g'ri")

tekshir("ali@example.com")
tekshir("laylo.v@maktab.uz")
tekshir("jasur.example.com")
tekshir("test@@example.com")
tekshir("ali@example")
--- checks
for _e in ["ali@example.com", "laylo.v@maktab.uz", "a_b-1@mail.example.org"]:
    assert re.search(andoza, _e), f"{_e} to'g'ri manzil, lekin andoza uni topmadi."
for _e in ["jasur.example.com", "test@@example.com", "ali@example", "ali @example.com", "ali@example.com!", "@example.com"]:
    assert not re.search(andoza, _e), f"{_e} noto'g'ri manzil, lekin andoza uni qabul qildi. ^ va $ ni unutmang."
--- solution
import re

andoza = r"^[\w.-]+@[\w-]+(\.[\w-]+)*\.[a-zA-Z]{2,}$"

def tekshir(email):
    if re.search(andoza, email):
        print(email, "- to'g'ri")
    else:
        print(email, "- noto'g'ri")

tekshir("ali@example.com")
tekshir("laylo.v@maktab.uz")
tekshir("jasur.example.com")
tekshir("test@@example.com")
tekshir("ali@example")
--- hints
- Boshi ^ va oxiri $ bilan belgilanadi, shunda butun matn tekshiriladi.
- @ dan oldingi qism: [\w.-]+
- Oxirgi qism: \.[a-zA-Z]{2,}$
--- expected
ali@example.com - to'g'ri
laylo.v@maktab.uz - to'g'ri
jasur.example.com - noto'g'ri
test@@example.com - noto'g'ri
ali@example - noto'g'ri
--- task
Veb-server jurnalini tahlil qiling. `tahlil(satr)` nomlangan guruhli andoza bilan `{"ip", "metod", "yol", "status"}` lug'atini qaytarsin (`status` — `int`), satr mos kelmasa `None`:

```
10.0.0.5 - - [01/Sep/2026:10:15:00 +0500] "GET /mahsulot/7?x=1 HTTP/1.1" 200 512
```

`yol` da `?` va undan keyingisi **bo'lmasin**.

`niqobla(matn)` — matndagi 16 xonali karta raqamlarini (4 tadan, orasida bo'sh joy, `-` yoki hech narsa) `**** 1234` ko'rinishiga keltirsin.
--- starter
import re

def tahlil(satr):
    return None

def niqobla(matn):
    return matn

print(tahlil('10.0.0.5 - - [01/Sep/2026:10:15:00 +0500] "GET /mahsulot/7?x=1 HTTP/1.1" 200 512'))
print(niqobla("Karta: 8600 1234 5678 9012, tel: 998901234567"))
--- checks
_s = '10.0.0.5 - - [01/Sep/2026:10:15:00 +0500] "GET /mahsulot/7?x=1 HTTP/1.1" 200 512'
assert tahlil(_s) == {"ip": "10.0.0.5", "metod": "GET", "yol": "/mahsulot/7", "status": 200}, f"Natija: {tahlil(_s)}"
assert tahlil('1.2.3.4 - ali [x] "POST /kirish HTTP/2" 401 0') == {"ip": "1.2.3.4", "metod": "POST", "yol": "/kirish", "status": 401}, "So'rovsiz yo'l va foydalanuvchi nomi bor satr ham o'qilsin."
assert tahlil("buzuq satr") is None, "Mos kelmasa None."
assert niqobla("A 8600 1234 5678 9012 B") == "A **** 9012 B", f"Natija: {niqobla('A 8600 1234 5678 9012 B')}"
assert niqobla("8600-1234-5678-9012 8600123456789012") == "**** 9012 **** 9012", "Chiziqcha bilan va ajratgichsiz ham ishlasin."
assert niqobla("tel 998901234567, id 86001234567890123") == "tel 998901234567, id 86001234567890123", "12 va 17 xonali sonlarga tegmang: chegaralarni tekshiring."
--- solution
import re

SATR = re.compile(
    r'(?P<ip>\S+) \S+ \S+ \[[^\]]*\] "(?P<metod>[A-Z]+) (?P<yol>[^ ?"]+)[^"]*" (?P<status>\d{3})\b'
)
KARTA = re.compile(r"(?<!\d)(?:\d{4}[ -]?){3}(\d{4})(?!\d)")

def tahlil(satr):
    m = SATR.match(satr)
    if m is None:
        return None
    return {**m.groupdict(), "status": int(m["status"])}

def niqobla(matn):
    return KARTA.sub(r"**** \1", matn)

print(tahlil('10.0.0.5 - - [01/Sep/2026:10:15:00 +0500] "GET /mahsulot/7?x=1 HTTP/1.1" 200 512'))
print(niqobla("Karta: 8600 1234 5678 9012, tel: 998901234567"))
--- hints
- (?P<ip>\S+) guruhga nom beradi, m.groupdict() lug'at qaytaradi.
- (?<!\d) va (?!\d) raqamning yonida yana raqam yo'qligini tekshiradi.
--- expected
{'ip': '10.0.0.5', 'metod': 'GET', 'yol': '/mahsulot/7', 'status': 200}
Karta: **** 9012, tel: 998901234567
