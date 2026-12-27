**Qisman funksiya** — mavjud funksiyaning ba'zi argumentlari oldindan to'ldirilgan yangi ko'rinishi. Uni `functools.partial` yasaydi.

```python run
from functools import partial

def kopaytir(x, y):
    return x * y

ikkilantir = partial(kopaytir, 2)     # x = 2 bo'lib qotirildi
print(ikkilantir(4))
print(ikkilantir(10))
```

Endi `ikkilantir(4)` xuddi `kopaytir(2, 4)` kabi ishlaydi.

## Nomli argumentlar

Argument nomi bilan qotirilsa, uni keyin boshqa qiymatga almashtirish ham mumkin:

```python run
from functools import partial

def xabar(matn, daraja="INFO", belgi="*"):
    print(f"{belgi} [{daraja}] {matn}")

xato = partial(xabar, daraja="XATO", belgi="!")
xato("Motor ulanmagan")
xato("Sensor javob bermadi", belgi="?")
```

## Tayyor funksiyalar bilan

```python run
from functools import partial

ikkilikdan = partial(int, base=2)
print(ikkilikdan("1010"), ikkilikdan("11111111"))

vergulli = partial(print, sep=", ")
vergulli("olma", "nok", "uzum")
```

## Qayerda kerak?

Ko'pincha boshqa funksiya **bitta** argumentli funksiya kutadi, sizniki esa ko'proq argument oladi:

```python run
from functools import partial

def cheklash(kichik, katta, qiymat):
    return max(kichik, min(katta, qiymat))

quvvat = partial(cheklash, -100, 100)      # motor quvvati chegarasi
print(list(map(quvvat, [50, 140, -300])))
```

Qisman funksiyaning ichiga qarash ham mumkin:

```python run
from functools import partial
p = partial(int, base=2)
print(p.func, p.args, p.keywords)
```

> `lambda y: kopaytir(2, y)` ham shu ishni qiladi. `partial` maqsadni aniqroq ko'rsatadi va qiymatni yaratilgan paytda eslab qoladi.
--- task
`func(u, v, w, x)` funksiyasi berilgan. `partial` bilan birinchi uch argumentini `5`, `6`, `7` ga qotirib, `p` funksiyasini yarating va `p(8)` natijasini chiqaring.
--- starter
from functools import partial

def func(u, v, w, x):
    return u * 4 + v * 3 + w * 2 + x

p = None
--- checks
assert isinstance(p, partial), "p ni partial(...) bilan yarating."
assert p(8) == 60 and p(0) == 52, f"p(8) natijasi 60 bo'lishi kerak, hozir {p(8)}."
assert _out.strip() == "60", "p(8) natijasini print qiling."
--- solution
from functools import partial

def func(u, v, w, x):
    return u * 4 + v * 3 + w * 2 + x

p = partial(func, 5, 6, 7)
print(p(8))
--- hints
- partial(funksiya, birinchi, ikkinchi, uchinchi)
--- expected
60
