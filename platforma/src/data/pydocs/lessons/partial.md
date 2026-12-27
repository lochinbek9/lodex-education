**Qisman funksiya** — mavjud funksiyaning bir qismi oldindan to'ldirilgan argumentlari bilan yangi funksiya. Uni `functools.partial` yaratadi. Matematikada bu f(x, y) dan g(y) = f(2, y) ni hosil qilishga mos keladi.

```python run
from functools import partial

def kopaytir(x, y):
    return x * y

ikkilantir = partial(kopaytir, 2)     # x = 2
print(ikkilantir(4))
print(ikkilantir(10))
```

O'rinli argumentlar **chapdan** to'ldiriladi. `ikkilantir(4)` chaqiruvi `kopaytir(2, 4)` ga teng.

## Nomli argumentlar

Nomi bilan qotirilgan argument standart qiymatga aylanadi, uni chaqiruvda almashtirish mumkin:

```python run
from functools import partial

def yoz(matn, daraja="INFO", modul="asosiy"):
    print(f"[{daraja}] {modul}: {matn}")

xato = partial(yoz, daraja="XATO", modul="baza")
xato("ulanish uzildi")
xato("so'rov sekin", daraja="OGOHLANTIRISH")
```

O'rtadagi parametr faqat nomi bilan qotiriladi. Undan keyingilari ham endi nomi bilan berilishi kerak, aks holda to'qnashuv chiqadi:

```python run error
from functools import partial

def f(a, b, c):
    return a, b, c

g = partial(f, b=20)
print(g(1, c=3))
g(1, 3)              # 3 yana b ga tushadi
```

## Tayyor funksiyalar bilan

```python run
from functools import partial

ikkilikdan = partial(int, base=2)
print(ikkilikdan("1010"), ikkilikdan("11111111"))

kamayish = partial(sorted, reverse=True)
print(kamayish([3, 1, 2]))
```

## Qayerda kerak

Ko'p funksiyalar **bitta** argumentli funksiya kutadi: `map`, `filter`, `sorted(key=...)`, tugma bosilganda chaqiriladigan funksiya. Sizniki esa ko'proq argument oladi:

```python run
from functools import partial

def cheklash(kichik, katta, qiymat):
    return max(kichik, min(katta, qiymat))

foiz = partial(cheklash, 0, 100)
print(list(map(foiz, [50, 140, -30])))

tugmalar = {nom: partial(print, "bosildi:", nom) for nom in ("saqlash", "bekor")}
tugmalar["saqlash"]()
```

## partial va lambda

Ikkalasi ham shu ishni qiladi, lekin qiymatni turli paytda oladi. `partial` argumentni **yaratilganda** saqlaydi, lambda tashqi o'zgaruvchini **chaqirilganda** o'qiydi:

```python run
from functools import partial

n = 2
p = partial(pow, n)
l = lambda x: pow(n, x)
n = 10
print(p(3), l(3))

print([f(1) for f in [partial(max, i) for i in (5, 6, 7)]])    # sikl tuzog'i yo'q
```

| | `partial` | `lambda` |
| --- | --- | --- |
| Qiymat olinishi | yaratilganda | chaqirilganda |
| Ichini ko'rish | `p.func`, `p.args`, `p.keywords` | yo'q |
| Argumentni o'zgartirish | yo'q, faqat qotirish | istalgan ifoda |

```python run
from functools import partial
p = partial(int, base=2)
print(p.func, p.args, p.keywords)
```

`partial` obyektida `__name__` yo'q. Nom va hujjat kerak bo'lsa, oddiy `def` yozing yoki `functools.update_wrapper` ishlating.

## partialmethod

Klass ichida metodning sozlangan ko'rinishlarini yaratadi:

```python run
from functools import partialmethod

class Chiroq:
    def __init__(self):
        self.yoniq = False
    def holat_ber(self, qiymat):
        self.yoniq = qiymat
    yoq = partialmethod(holat_ber, True)
    ochir = partialmethod(holat_ber, False)

c = Chiroq()
c.yoq(); print(c.yoniq)
c.ochir(); print(c.yoniq)
```

Bir xil andozali bir nechta funksiya kerak bo'lsa — `partial`. Murakkabroq mantiq yoki holat kerak bo'lsa — [yopilma](/python/closure) yoki klass.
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
--- task
`functools.partial` ning o'zini yozing. `qisman(f, *args, **kwargs)`:

- keyingi chaqiruvdagi o'rinli argumentlar oldingilaridan **keyin** qo'shiladi;
- nomli argumentlar birlashadi, yangisi ustun;
- har chaqiruv mustaqil: biri ikkinchisiga ta'sir qilmaydi.

So'ng `qisman` bilan `ikkilik` (matnni ikkilik sanoqdan `int` ga aylantiradi) va `kamayish` (`sorted` teskari tartibda) funksiyalarini yarating.
--- starter
def qisman(f, *args, **kwargs):
    return f

ikkilik = int
kamayish = sorted

print(ikkilik("101"), kamayish([1, 3, 2]))
--- checks
assert "import" not in _src, "functools siz, o'zingiz yozing."
def _f(*a, **k): return a, k
_p = qisman(_f, 1, 2, x=1, y=2)
assert callable(_p), "qisman funksiya qaytarsin."
assert _p(3, y=5, z=6) == ((1, 2, 3), {"x": 1, "y": 5, "z": 6}), f"Natija: {_p(3, y=5, z=6)}"
assert _p() == ((1, 2), {"x": 1, "y": 2}), "Oldingi chaqiruv keyingisiga ta'sir qildi: saqlangan lug'atni o'zgartirmang."
assert ikkilik("101") == 5 and ikkilik("1111") == 15, "ikkilik('101') = 5"
assert kamayish([1, 3, 2]) == [3, 2, 1] and kamayish(["bb", "a"], key=len) == ["bb", "a"], "kamayish([1, 3, 2]) = [3, 2, 1]"
--- solution
def qisman(f, *args, **kwargs):
    def chaqir(*yangi, **yangi_nomli):
        return f(*args, *yangi, **{**kwargs, **yangi_nomli})
    return chaqir

ikkilik = qisman(int, base=2)
kamayish = qisman(sorted, reverse=True)

print(ikkilik("101"), kamayish([1, 3, 2]))
--- hints
- Yopilma ichida: f(*args, *yangi, **{**kwargs, **yangi_nomli})
- int("101", base=2), sorted(a, reverse=True)
--- expected
5 [3, 2, 1]
