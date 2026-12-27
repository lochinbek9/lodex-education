Dastur kattalashganda uni bitta faylda saqlash qiyinlashadi. **Modul** — `.py` kengaytmali oddiy Python fayli. Undagi funksiya va o'zgaruvchilarni boshqa fayllar `import` bilan oladi.

## Tayyor modullar

Python bilan birga yuzlab modul keladi, ular **standart kutubxona** deyiladi:

```python run
import math
print(math.sqrt(144))
print(math.pi)

import random
print(random.randint(1, 6))    # har safar boshqa son
```

## Import usullari

```python run
import math                    # math.sqrt(...)
from math import sqrt, pi      # faqat kerakli nomlar
import datetime as dt          # qisqa nom bilan

print(math.sqrt(9), sqrt(16), round(pi, 2))
print(dt.date(2026, 9, 1).year)
```

> `from modul import *` hamma nomni birdan oladi. Undan foydalanmang: qaysi nom qayerdan kelgani bilinmay qoladi va nomlar bir-birini bosib ketadi.

## O'z modulingiz

Kompyuteringizda modul — bu shunchaki yonma-yon turgan ikkinchi fayl. Bu yerda fayl yo'q, shuning uchun uni avval kod bilan yaratamiz:

```python run
import importlib, sys

with open("hisob.py", "w", encoding="utf-8") as f:
    f.write('''
QQS = 0.12

def narx_qqs_bilan(narx):
    return narx * (1 + QQS)

print("hisob moduli yuklandi")
''')
importlib.invalidate_caches()     # yangi fayl paydo bo'lganini bildiramiz
sys.modules.pop("hisob", None)

import hisob
import hisob                      # ikkinchi marta yuklanmaydi

print(hisob.QQS)
print(hisob.narx_qqs_bilan(1000))
```

Modul **birinchi** importda bir marta bajariladi, keyingi importlar tayyorini oladi.

## if __name__ == "__main__"

Fayl to'g'ridan-to'g'ri ishga tushirilsa, uning `__name__` qiymati `"__main__"` bo'ladi, import qilinsa — modul nomi. Shu bilan sinov kodini ajratish mumkin:

```python run
def asosiy():
    print("Dastur boshlandi")

if __name__ == "__main__":
    asosiy()
```

## Modul ichida nima bor?

`dir()` moduldagi nomlarni, `help()` esa hujjatni ko'rsatadi:

```python run
import math
print([nom for nom in dir(math) if nom.startswith("is")])
help(math.gcd)
```

## Paketlar

**Paket** — modullar solingan papka. Odatda uning ichida `__init__.py` fayli bo'ladi:

```
robot/
    __init__.py
    motor.py
    sensor.py
```

```python
import robot.motor
from robot import sensor
from robot.motor import yurgiz
```

`__init__.py` paket birinchi marta import qilinganda bajariladi. U bo'sh bo'lishi ham mumkin.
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
