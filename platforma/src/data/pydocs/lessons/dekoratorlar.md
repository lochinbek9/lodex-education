**Dekorator** — funksiyani qabul qilib, uning o'zgartirilgan ko'rinishini qaytaradigan funksiya. U funksiya, metod yoki klass kodiga tegmasdan unga xatti-harakat qo'shadi: vaqtni o'lchash, ruxsatni tekshirish, natijani keshlash, qayta urinish.

Bu mavzu ikki tushunchaga tayanadi: [*args va **kwargs](/python/argumentlar) hamda [yopilmalar](/python/closure).

## @ yozuvi nima qiladi

```python
@dekorator
def funksiya(arg):
    return "qiymat"
```

Bu quyidagining qisqa ko'rinishi, boshqa hech narsa emas:

```python
def funksiya(arg):
    return "qiymat"
funksiya = dekorator(funksiya)
```

Birinchi dekorator — funksiyani ikki marta bajaradi:

```python run
def takrorla(eski):
    def yangi(*args, **kwargs):
        eski(*args, **kwargs)
        eski(*args, **kwargs)
    return yangi

@takrorla
def kopaytma(a, b):
    print(a * b)

kopaytma(2, 3)
```

> Dekorator kodi funksiya **ta'riflanganda** (odatda import paytida) bajariladi, ichki `yangi` esa har chaqiruvda.

## Natija, argument va tekshiruv

O'rovchi funksiya natijani o'zgartirishi, argumentni o'zgartirishi yoki chaqiruvni rad etishi mumkin:

```python run
def natijani_ikkilantir(eski):
    def yangi(*args, **kwargs):
        return 2 * eski(*args, **kwargs)
    return yangi

def argumentni_ikkilantir(eski):
    def yangi(arg):
        return eski(arg * 2)
    return yangi

def manfiy_emas(eski):
    def yangi(arg):
        if arg < 0:
            raise ValueError("manfiy argument")
        return eski(arg)
    return yangi

@natijani_ikkilantir
def f(x): return x + 1

@argumentni_ikkilantir
def g(x): return x + 1

@manfiy_emas
def ildiz(x): return x ** 0.5

print(f(5), g(5), ildiz(9))
try:
    ildiz(-1)
except ValueError as xato:
    print(xato)
```

`return` ni unutish eng keng tarqalgan xato: o'ralgan funksiya jimgina `None` qaytara boshlaydi.

## functools.wraps

O'rashdan keyin funksiyaning nomi, hujjati va imzosi yo'qoladi. `wraps` ularni ko'chiradi, uni **doim** yozing. Har bir dekorator shu andozadan boshlanadi:

```python run
import functools

def oddiy(f):
    def yangi(*args, **kwargs):
        return f(*args, **kwargs)
    return yangi

def togri(f):
    @functools.wraps(f)
    def yangi(*args, **kwargs):
        return f(*args, **kwargs)
    return yangi

@oddiy
def a():
    """A hujjati."""

@togri
def b():
    """B hujjati."""

print(a.__name__, a.__doc__)
print(b.__name__, b.__doc__, b.__wrapped__ is not None)
```

## Parametrli dekorator

`@kopaytir(3)` da avval `kopaytir(3)` chaqiriladi va u dekoratorni **qaytaradi**. Shuning uchun uch qavat funksiya kerak:

```python run
import functools

def kopaytir(koeffitsiyent):              # 1: sozlama
    def dekorator(eski):                  # 2: funksiya
        @functools.wraps(eski)
        def yangi(*args, **kwargs):       # 3: chaqiruv
            return koeffitsiyent * eski(*args, **kwargs)
        return yangi
    return dekorator

@kopaytir(3)
def qaytar(son):
    return son

print(qaytar(5))
```

## Amaliy misol: qayta urinish

Tarmoq so'rovi vaqtincha muvaffaqiyatsiz bo'lishi mumkin:

```python run
import functools, time

def qayta_urin(marta=3, xatolar=(Exception,), kutish=0.01):
    def dekorator(f):
        @functools.wraps(f)
        def yangi(*args, **kwargs):
            for urinish in range(1, marta + 1):
                try:
                    return f(*args, **kwargs)
                except xatolar as xato:
                    print(f"{urinish}-urinish: {xato}")
                    if urinish == marta:
                        raise
                    time.sleep(kutish * 2 ** (urinish - 1))
        return yangi
    return dekorator

javoblar = iter([ConnectionError("uzildi"), ConnectionError("band"), "ma'lumot"])

@qayta_urin(marta=3, xatolar=(ConnectionError,))
def yukla():
    x = next(javoblar)
    if isinstance(x, Exception):
        raise x
    return x

print(yukla())
```

## Bir nechta dekorator

Pastdagisi birinchi qo'llanadi: `a = qalin(kursiv(a))`.

```python run
def teg(nom):
    def dekorator(f):
        return lambda *a: f"<{nom}>{f(*a)}</{nom}>"
    return dekorator

@teg("b")
@teg("i")
def matn(s):
    return s

print(matn("salom"))
```

## Holat saqlovchi dekorator

Klass ham dekorator bo'la oladi: `__init__` funksiyani oladi, `__call__` chaqiruvni bajaradi:

```python run
import functools

class Sanagich:
    def __init__(self, f):
        functools.update_wrapper(self, f)
        self.f, self.soni = f, 0
    def __call__(self, *args, **kwargs):
        self.soni += 1
        return self.f(*args, **kwargs)

@Sanagich
def salom():
    return "salom"

salom(); salom()
print(salom.soni, salom.__name__)
```

## Tayyor dekoratorlar

| Dekorator | Vazifasi |
| --- | --- |
| `functools.cache`, `lru_cache(maxsize)` | natijani eslab qolish |
| `functools.singledispatch` | argument turiga qarab funksiya tanlash |
| `property`, `classmethod`, `staticmethod` | klass metodlari |
| `dataclasses.dataclass` | klassga metodlar qo'shish |
| `contextlib.contextmanager` | generatordan kontekst menejeri |

```python run
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(100))
print(fib.cache_info())
```

Kesh faqat bir xil argumentga doim bir xil natija beradigan funksiyaga mos, argumentlari esa xeshlanadigan bo'lishi kerak.

## Me'yor

Dekorator **kesishuvchi** vazifalar uchun: jurnal, ruxsat, kesh, tranzaksiya. Asosiy mantiqni unga yashirmang: o'quvchi funksiya tanasiga qaraganda nima bo'layotganini tushunishi kerak.
--- task
`tur_tekshir(tur)` dekoratorini yozing. Funksiyaga berilgan argument shu turda bo'lmasa, `Noto'g'ri tur` matnini chiqarsin va `None` qaytarsin. Tur mos bo'lsa, funksiya odatdagidek ishlasin.
--- starter
def tur_tekshir(tur):
    def dekorator(funksiya):
        def oram(arg):
            # Shu yerga tekshiruv yozing
            return funksiya(arg)
        return oram
    return dekorator

@tur_tekshir(int)
def ikkilantir(son):
    return son * 2

@tur_tekshir(str)
def birinchi_harf(soz):
    return soz[0]

print(ikkilantir(2))
ikkilantir("Salom")
print(birinchi_harf("Salom"))
birinchi_harf(["Salom"])
--- checks
assert ikkilantir(21) == 42, "Tur to'g'ri bo'lsa, funksiya natijasi qaytishi kerak."
assert ikkilantir("ha") is None, "Tur noto'g'ri bo'lsa, funksiya chaqirilmasligi kerak."
assert birinchi_harf(["a"]) is None, "birinchi_harf faqat str qabul qilishi kerak."
assert _out.split("\n")[:4] == ["4", "Noto'g'ri tur", "S", "Noto'g'ri tur"], "Tur mos kelmasa «Noto'g'ri tur» chiqsin."
--- solution
def tur_tekshir(tur):
    def dekorator(funksiya):
        def oram(arg):
            if not isinstance(arg, tur):
                print("Noto'g'ri tur")
                return None
            return funksiya(arg)
        return oram
    return dekorator

@tur_tekshir(int)
def ikkilantir(son):
    return son * 2

@tur_tekshir(str)
def birinchi_harf(soz):
    return soz[0]

print(ikkilantir(2))
ikkilantir("Salom")
print(birinchi_harf("Salom"))
birinchi_harf(["Salom"])
--- hints
- isinstance(arg, tur) turni tekshiradi.
- Mos kelmasa: print("Noto'g'ri tur") va return None
--- expected
4
Noto'g'ri tur
S
Noto'g'ri tur
--- task
`qayta_urin(marta, xatolar=(Exception,))` dekoratorini yozing:

- funksiya ko'rsatilgan turdagi xato bersa, jami `marta` martagacha chaqiriladi;
- oxirgi urinishda ham xato bo'lsa, **asl xato** chiqadi;
- ro'yxatda yo'q xato darhol o'tadi;
- o'ralgan funksiyada `.urinishlar` atributi — oxirgi chaqiruvda nechta urinish bo'lgani;
- nom va docstring saqlanadi.
--- starter
import functools

def qayta_urin(marta, xatolar=(Exception,)):
    def dekorator(f):
        return f
    return dekorator

holat = {"n": 0}

@qayta_urin(3)
def yukla():
    """Ma'lumotni yuklaydi."""
    holat["n"] += 1
    if holat["n"] < 3:
        raise ConnectionError("uzildi")
    return "tayyor"

try:
    print(yukla(), holat["n"])
except ConnectionError as xato:
    print("xato:", xato)
--- checks
def _q(marta, *natija, x=(Exception,)):
    _n = iter(natija)
    @qayta_urin(marta, xatolar=x)
    def _f(a, b=1):
        """h"""
        r = next(_n)
        if isinstance(r, Exception): raise r
        return r, a, b
    return _f
def _e(f):
    try:
        return f(1)
    except Exception as e:
        return e
_f = _q(3, ConnectionError("1"), ConnectionError("2"), "ok")
assert _e(_f) == ("ok", 1, 1) and _f.urinishlar == 3, "Uchinchi urinishda muvaffaqiyat: natija qaytsin, urinishlar = 3."
_f = _q(2, KeyError("a"), KeyError("b"), "ok")
_x = _e(_f)
assert isinstance(_x, KeyError) and _x.args == ("b",), "Urinishlar tugasa, oxirgi asl xato chiqsin."
_f = _q(5, KeyError("a"), "ok", x=(ValueError,))
assert isinstance(_e(_f), KeyError) and _f.urinishlar == 1, "Ro'yxatda yo'q xatoda qayta urinilmasin."
_f = _q(3, "a", "b")
assert _f(7, b=8) == ("a", 7, 8) and _f.urinishlar == 1, "Argumentlar uzatilsin, birinchi urinishda urinishlar = 1."
assert _f.__name__ == "_f" and _f.__doc__ == "h", "functools.wraps ishlating."
--- solution
import functools

def qayta_urin(marta, xatolar=(Exception,)):
    def dekorator(f):
        @functools.wraps(f)
        def oram(*args, **kwargs):
            for i in range(1, marta + 1):
                oram.urinishlar = i
                try:
                    return f(*args, **kwargs)
                except xatolar:
                    if i == marta:
                        raise
        oram.urinishlar = 0
        return oram
    return dekorator

holat = {"n": 0}

@qayta_urin(3)
def yukla():
    """Ma'lumotni yuklaydi."""
    holat["n"] += 1
    if holat["n"] < 3:
        raise ConnectionError("uzildi")
    return "tayyor"

try:
    print(yukla(), holat["n"])
except ConnectionError as xato:
    print("xato:", xato)
--- hints
- Uch qavat: qayta_urin → dekorator → oram.
- except ichidagi yalang'och raise asl xatoni qayta chiqaradi.
- Funksiya ham obyekt: oram.urinishlar = i
--- expected
tayyor 3
