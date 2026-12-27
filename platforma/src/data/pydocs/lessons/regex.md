**Regular ifoda** (regex) — matn andozasi. U bilan telefon raqami, email yoki sanani topish, tekshirish va almashtirish mumkin. Python'da buning uchun `re` moduli bor.

```python run
import re

matn = "Aloqa: +998 90 123-45-67, ofis 71 200-11-22"
print(re.findall(r"\d{3}-\d{2}-\d{2}", matn))
```

Andoza oldidagi `r` — "xom matn": unda `\` belgisi maxsus ma'no olmaydi. Regex yozganda doim `r"..."` ishlating.

## Asosiy belgilar

| Belgi | Ma'nosi |
| --- | --- |
| `.` | istalgan bitta belgi |
| `\d` `\w` `\s` | raqam; harf, raqam yoki `_`; bo'sh joy |
| `[abc]` `[a-z]` `[^0-9]` | ro'yxatdan biri; oraliq; ro'yxatdan tashqari |
| `*` `+` `?` | 0 va undan ko'p; 1 va undan ko'p; 0 yoki 1 marta |
| `{2}` `{2,4}` | aynan 2 marta; 2 dan 4 gacha |
| `^` `$` | matn boshi; matn oxiri |
| `(...)` `a\|b` | guruh; `a` yoki `b` |

Maxsus belgining o'zi kerak bo'lsa, oldiga `\` qo'yiladi: `\.` — nuqta.

## Asosiy funksiyalar

```python run
import re

matn = "Robot 3 metr yurdi, keyin 12 metr orqaga qaytdi"

m = re.search(r"\d+", matn)       # birinchi moslik
print(m.group(), m.start())
print(re.findall(r"\d+", matn))   # hammasi
print(re.sub(r"\d+", "N", matn))  # almashtirish
print(re.split(r"[,;]\s*", "a, b;c"))
```

`search` hech narsa topmasa `None` qaytaradi, shuning uchun natijani tekshirib oling:

```python run
import re

m = re.search(r"\d+", "raqam yo'q")
print(m.group() if m else "Topilmadi")
```

`re.match` faqat matn boshidan, `re.fullmatch` esa matnning hammasi mosligini tekshiradi.

## Guruhlar

Qavs bilan kerakli qismlar ajratiladi. `(?P<nom>...)` guruhga nom beradi:

```python run
import re

m = re.search(r"(\d{2})\.(\d{2})\.(\d{4})", "Sana: 05.09.2026")
print(m.groups())

m = re.search(r"(?P<ism>\w+):\s*(?P<ball>\d+)", "Laylo: 95")
print(m["ism"], int(m["ball"]))
```

## Ochko'z va kamtar

`+` va `*` iloji boricha **ko'p** belgi oladi. Orqasiga `?` qo'yilsa, iloji boricha kam oladi:

```python run
import re

html = "<b>bir</b><b>ikki</b>"
print(re.findall(r"<b>.*</b>", html))
print(re.findall(r"<b>.*?</b>", html))
```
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
