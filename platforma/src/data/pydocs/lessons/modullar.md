**Modul** — ma'lum vazifaga ega dastur bo'lagi, amalda `.py` kengaytmali oddiy fayl. Modul nomi fayl nomi bilan bir xil. Masalan, o'yin dasturida bir modul mantiqqa, boshqasi ekranga chizishga javob beradi va ular alohida tahrirlanadi.

## Modul yozish

Ikki fayldan iborat loyiha:

```
oyin/
    game.py
    draw.py
```

`draw.py` funksiyalarni saqlaydi, `game.py` ularni `import` bilan oladi va nuqta orqali murojaat qiladi:

```python
# draw.py
def draw_game(natija):
    print("Hisob:", natija)
```

```python
# game.py
import draw

def play_game():
    return "3 : 2"

def main():
    natija = play_game()
    draw.draw_game(natija)

if __name__ == "__main__":
    main()
```

Brauzerda alohida fayl yo'q, shuning uchun bu darsda modullarni avval kod bilan yozib olamiz. Quyidagi misol yuqoridagi loyihaning ishlaydigan nusxasi:

```python run
import importlib, pathlib, sys

pathlib.Path("draw.py").write_text('''
def draw_game(natija):
    print("Hisob:", natija)
''', encoding="utf-8")
importlib.invalidate_caches()       # yangi fayl paydo bo'lganini bildiramiz
sys.modules.pop("draw", None)
if "" not in sys.path:
    sys.path.insert(0, "")

import draw
draw.draw_game("3 : 2")
print(draw.__name__)
```

## Import nima qiladi

`import draw` satri uch ishni bajaradi:

1. `sys.modules` keshiga qaraydi: modul yuklangan bo'lsa, tayyorini oladi.
2. Topilmasa, avval ichki modullardan, keyin `sys.path` dagi papkalardan qidiradi. Ro'yxatda birinchi bo'lib ishga tushirilgan fayl papkasi turadi.
3. Fayl kodini **bir marta** bajaradi va hosil bo'lgan modul obyektini `draw` nomiga bog'laydi.

Modul baytkodi `__pycache__` papkasidagi `.pyc` faylda saqlanadi, shuning uchun keyingi ishga tushirish tezroq. Uni qo'lda boshqarish shart emas va u git'ga qo'shilmaydi.

> Faylingizni `random.py`, `math.py` yoki `csv.py` deb nomlamang: papkangizdagi fayl standart modulni to'sib qo'yishi mumkin.

## Import usullari

```python run
import math                       # to'liq nom bilan: math.sqrt
from math import sqrt, pi         # nomlarni joriy nomlar fazosiga olish
import datetime as dt             # boshqa nom bilan
from collections import Counter as Sanagich

print(math.sqrt(9), sqrt(16), round(pi, 4))
print(dt.date(2026, 9, 1), Sanagich("aab"))
```

**Nomlar fazosi** (namespace) — nomlar va obyektlar jadvali. `import math` unga bitta nom qo'shadi, `from math import sqrt` esa funksiyaning o'zini. Ikkinchisi qisqaroq, lekin bir xil nomlar bir-birini bosib ketishi mumkin:

```python run
from math import sqrt
from cmath import sqrt         # oldingisi yo'qoldi
print(sqrt(4))
```

`from modul import *` barcha ochiq nomlarni oladi. Undan foydalanmang: nom qayerdan kelgani bilinmaydi, modulga yangi funksiya qo'shilsa, sizning nomingizni jimgina almashtirishi mumkin.

## Shartga qarab import

`as` bir xil interfeysli modullardan birini tanlashga imkon beradi, qolgan kod o'zgarmaydi:

```python run
import importlib

format_nomi = "json"
kodlovchi = importlib.import_module(format_nomi if format_nomi == "json" else "pickle")
print(kodlovchi.dumps([1, 2]))

try:
    import mavjud_bolmagan_tez_kutubxona as hisob
except ImportError:
    import math as hisob             # zaxira variant
print(hisob.sqrt(25))
```

## Bir marta bajarilish

Modul kodi faqat birinchi importda bajariladi, keyin hamma joy **bitta** modul obyektini oladi. Shuning uchun moduldagi obyekt butun dastur uchun yagona (singleton) bo'ladi. Umumiy sozlama yoki ulanish shunday saqlanadi:

```python run
import importlib, pathlib, sys

pathlib.Path("ekran.py").write_text('''
print("ekran moduli bajarildi")

class Ekran:
    def __init__(self):
        self.chizilgan = 0

asosiy = Ekran()
''', encoding="utf-8")
importlib.invalidate_caches()
sys.modules.pop("ekran", None)
if "" not in sys.path:
    sys.path.insert(0, "")

import ekran
import ekran                         # qayta bajarilmaydi
from ekran import asosiy

asosiy.chizilgan += 1
print(ekran.asosiy.chizilgan, ekran.asosiy is asosiy)
```

## if __name__ == "__main__"

Fayl to'g'ridan-to'g'ri ishga tushirilsa, `__name__` qiymati `"__main__"`, import qilinsa — modul nomi bo'ladi. Shart ostidagi kod import paytida bajarilmaydi, ya'ni fayl ham dastur, ham kutubxona bo'la oladi:

```python run
def asosiy():
    print("Dastur sifatida ishga tushdi")

print(__name__)
if __name__ == "__main__":
    asosiy()
```

## Qidirish yo'lini kengaytirish

Boshqa papkadagi modulni topish uchun uch yo'l bor:

- muhit o'zgaruvchisi: `PYTHONPATH=/loyiha/kutubxona python game.py`;
- dastur ichida, import**dan oldin**: `sys.path.append("/loyiha/kutubxona")`;
- eng to'g'risi — kodni paket qilib, virtual muhitga o'rnatish: `python -m pip install -e .`

```python run
import sys
print(type(sys.path), len(sys.path) > 0)
print("json" in sys.stdlib_module_names)      # standart modulmi?
```

## Modulni o'rganish

`dir()` moduldagi nomlarni, `help()` hujjatni ko'rsatadi. `_` bilan boshlangan nomlar ichki hisoblanadi:

```python run
import math
print([n for n in dir(math) if not n.startswith("_")][:12])
help(math.gcd)
```

Standart kutubxonaning to'liq ro'yxati: [docs.python.org/3/library](https://docs.python.org/3/library/). Eng keraklilari:

| Modul | Vazifasi |
| --- | --- |
| `pathlib`, `os`, `shutil` | fayl va papkalar |
| `datetime`, `time` | sana va vaqt |
| `json`, `csv`, `sqlite3` | ma'lumot almashish va saqlash |
| `re`, `string` | matn |
| `collections`, `itertools`, `functools` | tuzilmalar va iteratorlar |
| `math`, `statistics`, `random`, `decimal` | hisob |
| `logging`, `argparse`, `unittest` | dastur yuritish va sinash |

> `random` xavfsizlik uchun yaramaydi. Parol va token uchun `secrets` moduli bor.

## Paketlar

**Paket** — modullar solingan papka. Undagi `__init__.py` fayli papkani oddiy paketga aylantiradi va paket birinchi import qilinganda bajariladi. Python 3.3 dan `__init__.py` siz ham import ishlaydi (nomlar fazosi paketi), lekin oddiy loyihada bu faylni qo'ying.

```python run
import importlib, pathlib, sys

p = pathlib.Path("moliya")
p.mkdir(exist_ok=True)
(p / "__init__.py").write_text('from .soliq import qqs\n__all__ = ["qqs"]\n', encoding="utf-8")
(p / "soliq.py").write_text('STAVKA = 0.12\n\ndef qqs(summa):\n    return summa * STAVKA\n', encoding="utf-8")
importlib.invalidate_caches()
if "" not in sys.path:
    sys.path.insert(0, "")

import moliya.soliq                 # to'liq yo'l bilan
from moliya import soliq            # modulni olish
from moliya import qqs              # __init__.py ochib bergan nom

print(moliya.soliq.STAVKA, soliq.qqs(1000), qqs(500))
```

`__init__.py` paketning **ochiq interfeysini** belgilaydi: foydalanuvchi ichki fayllar tuzilishini bilmasdan `from moliya import qqs` deb yozadi. `__all__` esa `import *` qaysi nomlarni olishini cheklaydi. Paket ichida nisbiy import ishlatiladi: `from .soliq import qqs`.

## Aylanma import

`a.py` `b` ni, `b.py` esa `a` ni import qilsa, birinchisi hali to'liq bajarilmagan bo'ladi va `ImportError` yoki `AttributeError` chiqadi. Yechim — umumiy kodni uchinchi modulga chiqarish.
--- task
`re` moduli ichidagi, nomida `find` so'zi bor barcha nomlarni topib, `topilgan` ro'yxatiga **alifbo tartibida** yig'ing va chiqaring.
--- starter
import re

topilgan = []

# Kodni shu yerga yozing

print(topilgan)
--- checks
assert topilgan == sorted(n for n in dir(re) if "find" in n), f"Hozirgi natija: {topilgan}. dir(re) dan nomida «find» borlarini oling."
--- solution
import re

topilgan = []

for nom in dir(re):
    if "find" in nom:
        topilgan.append(nom)
topilgan.sort()

print(topilgan)
--- hints
- dir(re) moduldagi hamma nomlar ro'yxatini beradi.
- if "find" in nom: sharti bilan saralang.
--- expected
['findall', 'finditer']
--- task
Dasturdan modul yarating va uni import qiling:

1. `hisob.py` faylini yozing: ichida `QQS = 12` va `qqs_bilan(summa)` funksiyasi (butun son: `summa * (100 + QQS) // 100`) bo'lsin;
2. modul **to'g'ridan-to'g'ri ishga tushirilgandagina** `sinov` so'zini chiqarsin, import qilinganda **chiqarmasin**;
3. `import hisob` qilib, `qqs_bilan(1000)` natijasini chiqaring.
--- starter
import sys
sys.path.insert(0, ".")

kod = '''
QQS = 12
print("sinov")
'''
with open("hisob.py", "w", encoding="utf-8") as f:
    f.write(kod)

sys.modules.pop("hisob", None)      # qayta ishga tushirishda yangisi yuklansin
--- checks
import runpy as _r, io as _io, contextlib as _cl
assert "hisob" in globals() and hasattr(hisob, "qqs_bilan"), "hisob modulini import qiling va unda qqs_bilan bo'lsin."
assert hisob.QQS == 12 and hisob.qqs_bilan(1000) == 1120 and hisob.qqs_bilan(50) == 56, "qqs_bilan(1000) = 1120 bo'lishi kerak."
assert _out.split() == ["1120"], f"Import paytida ortiqcha narsa chiqmasin, faqat 1120. Hozir: {_out.split()}"
_b = _io.StringIO()
with _cl.redirect_stdout(_b):
    _r.run_path("hisob.py", run_name="__main__")
assert _b.getvalue().strip() == "sinov", "To'g'ridan-to'g'ri ishga tushganda «sinov» chiqsin: if __name__ == \"__main__\":"
--- solution
import sys
sys.path.insert(0, ".")

kod = '''
QQS = 12

def qqs_bilan(summa):
    return summa * (100 + QQS) // 100

if __name__ == "__main__":
    print("sinov")
'''
with open("hisob.py", "w", encoding="utf-8") as f:
    f.write(kod)

sys.modules.pop("hisob", None)      # qayta ishga tushirishda yangisi yuklansin
import hisob
print(hisob.qqs_bilan(1000))
--- hints
- Modul kodi kod o'zgaruvchisidagi matn ichida yoziladi.
- if __name__ == "__main__": bloki import paytida bajarilmaydi.
--- expected
1120
