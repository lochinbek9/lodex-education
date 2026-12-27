**Dekorator** funksiyani qabul qilib, uning kengaytirilgan ko'rinishini qaytaradi. Shu bilan funksiya kodiga tegmasdan unga imkoniyat qo'shiladi: vaqtni o'lchash, tekshirish, natijani eslab qolish.

```python run
def elon_qil(funksiya):
    def oram(*args, **kwargs):
        print("->", funksiya.__name__, "boshlandi")
        natija = funksiya(*args, **kwargs)
        print("<-", funksiya.__name__, "tugadi")
        return natija
    return oram

@elon_qil
def yigindi(a, b):
    return a + b

print(yigindi(2, 3))
```

`@elon_qil` — qisqa yozuv, xolos. U `yigindi = elon_qil(yigindi)` bilan bir xil.

Uch narsaga e'tibor bering:

- `*args, **kwargs` — dekorator har qanday argumentli funksiyaga mos bo'lishi uchun;
- `return natija` — bu unutilsa, funksiya doim `None` qaytaradi;
- `return oram` — qavssiz, funksiyaning o'zi qaytadi.

## functools.wraps

Dekoratordan keyin funksiya nomi `oram` bo'lib qoladi. `wraps` asl nom va hujjatni saqlaydi, uni doim yozing:

```python run
from functools import wraps

def ikki_marta(funksiya):
    @wraps(funksiya)
    def oram(*args, **kwargs):
        funksiya(*args, **kwargs)
        return funksiya(*args, **kwargs)
    return oram

@ikki_marta
def salom(ism):
    """Salom beradi."""
    print("Salom,", ism)

salom("Laylo")
print(salom.__name__, "|", salom.__doc__)
```

## Argumentni tekshirish

```python run
from functools import wraps

def musbat(funksiya):
    @wraps(funksiya)
    def oram(son):
        if son < 0:
            raise ValueError("manfiy son mumkin emas")
        return funksiya(son)
    return oram

@musbat
def ildiz(son):
    return son ** 0.5

print(ildiz(16))
try:
    ildiz(-4)
except ValueError as xato:
    print("Xato:", xato)
```

## Parametrli dekorator

Dekoratorning o'ziga qiymat berish uchun yana bir qavat funksiya kerak:

```python run
from functools import wraps

def takrorla(marta):
    def dekorator(funksiya):
        @wraps(funksiya)
        def oram(*args, **kwargs):
            for _ in range(marta):
                natija = funksiya(*args, **kwargs)
            return natija
        return oram
    return dekorator

@takrorla(3)
def signal():
    print("bip")

signal()
```

## Tayyor dekoratorlar

`functools.cache` natijalarni eslab qoladi va takroriy hisobni yo'qotadi:

```python run
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
```

Klasslarda `@property`, `@staticmethod` va `@classmethod` ham dekoratorlar.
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
