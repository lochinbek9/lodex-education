**Introspeksiya** — dasturning ishlab turgan paytda obyektlar haqida ma'lumot olish qobiliyati: turi nima, qanday atributlari bor, funksiya qanday argument oladi. Muharrirdagi avtoto'ldirish, sinov kutubxonalari va veb-freymvorklar shunga tayanadi.

| Funksiya | Vazifasi |
| --- | --- |
| `help(x)` | hujjatni ko'rsatadi |
| `dir(x)` | atribut va metodlar nomlari |
| `type(x)` | obyekt turi |
| `id(x)` | obyektning o'ziga xos raqami |
| `repr(x)` | dasturchi uchun matn ko'rinishi |
| `hasattr` `getattr` `setattr` | atribut bilan nomi orqali ishlash |
| `callable(x)` | chaqirib bo'ladimi |
| `isinstance(x, T)` `issubclass(A, B)` | tur va meros tekshiruvi |
| `vars(x)` | obyekt atributlari lug'ati |
| `x.__doc__` `x.__name__` | hujjat va nom |

Ularning eng muhimi — `help()`: qolgan hamma funksiya nima qilishini u orqali bilib olasiz.

```python run
help(len)
print(len.__name__, callable(len), callable(5))
print(repr("matn\n"), type(3.5).__name__)
```

## Notanish obyektni o'rganish

Kutubxonadan noma'lum obyekt oldingiz. Avval turi, keyin ochiq nomlari, so'ng kerakligining hujjati:

```python run
from datetime import date

x = date(2026, 9, 1)
print(type(x))
print([n for n in dir(x) if not n.startswith("_")][:8])
print(x.isoweekday.__doc__.splitlines()[0])
print(x.isoweekday())
```

`__nom__` ko'rinishidagi nomlar — tilning maxsus metodlari, `_nom` esa ichki, kelgusi versiyada o'zgarishi mumkin.

## Turni tekshirish

`isinstance()` merosni hisobga oladi, `type(x) == T` esa yo'q:

```python run
class Hayvon: pass
class Mushuk(Hayvon): pass

m = Mushuk()
print(isinstance(m, Hayvon), type(m) == Hayvon)
print(isinstance(True, int), isinstance(3, (int, float)))
print(issubclass(Mushuk, Hayvon), [k.__name__ for k in Mushuk.__mro__])
```

Aniq klass o'rniga **imkoniyatni** tekshirish moslashuvchanroq. Buning uchun `collections.abc` bor:

```python run
from collections.abc import Iterable, Mapping, Callable

for x in ([1], "ab", {"a": 1}, 5, len):
    print(f"{x!r:<28}", isinstance(x, Iterable), isinstance(x, Mapping), isinstance(x, Callable))
```

## Atributga nomi orqali murojaat

Atribut nomi dastur davomida ma'lum bo'lsa, `getattr` ishlatiladi. Buyruqni metodga bog'lash bunga misol:

```python run
class Xizmat:
    def cmd_holat(self):
        return "ishlayapti"
    def cmd_versiya(self):
        return "2.1"
    def bajar(self, buyruq):
        metod = getattr(self, f"cmd_{buyruq}", None)
        return metod() if callable(metod) else f"noma'lum buyruq: {buyruq}"
    def buyruqlar(self):
        return [n.removeprefix("cmd_") for n in dir(self) if n.startswith("cmd_")]

x = Xizmat()
print(x.buyruqlar())
print(x.bajar("versiya"), "|", x.bajar("ochir"))
```

`cmd_` old qo'shimchasi bu yerda xavfsizlik chegarasi: usiz tashqaridan kelgan matn istalgan metodni chaqira olardi.

## vars() va __dict__

Oddiy obyekt atributlari lug'atda saqlanadi, metodlar esa klassda:

```python run
class Nuqta:
    olcham = 2
    def __init__(self, x, y):
        self.x, self.y = x, y

n = Nuqta(3, 4)
print(vars(n))
setattr(n, "rang", "ko'k")
print(vars(n), "olcham" in vars(n), "olcham" in vars(Nuqta))
```

## inspect

Funksiya imzosi, hujjati va turlarini o'qiydi:

```python run
import inspect

def otkaz(kimdan: str, kimga: str, summa: float, *, izoh: str = "") -> bool:
    """Hisoblar orasida pul o'tkazadi."""
    return True

imzo = inspect.signature(otkaz)
print(imzo)
for nom, p in imzo.parameters.items():
    majburiy = p.default is inspect.Parameter.empty
    print(f"{nom:<8} {p.annotation.__name__:<6} {'majburiy' if majburiy else 'ixtiyoriy'} {p.kind.description}")
print(inspect.getdoc(otkaz))
```

FastAPI kabi freymvorklar shu ma'lumotdan so'rovni tekshirish qoidalari va hujjatni avtomatik yaratadi. Umumiy g'oyasi:

```python run
import inspect

def chaqir(funksiya, malumot):
    """Matnli lug'atni funksiya kutgan turlarga aylantirib chaqiradi."""
    tayyor = {}
    for nom, p in inspect.signature(funksiya).parameters.items():
        if nom in malumot:
            tayyor[nom] = p.annotation(malumot[nom])
        elif p.default is p.empty:
            raise ValueError(f"{nom} majburiy")
    return funksiya(**tayyor)

def tolov(summa: float, oylar: int = 12):
    return round(summa / oylar, 2)

print(chaqir(tolov, {"summa": "1500", "oylar": "6"}), chaqir(tolov, {"summa": "1200"}))
```

## Me'yor

Introspeksiya vosita va kutubxona yozishda bebaho, oddiy ilova kodida esa ko'pincha ortiqcha. `getattr` bilan yig'ilgan chaqiruvni muharrir ham, qidiruv ham topa olmaydi. Oddiy lug'at yetarli bo'lsa, o'shani tanlang.
--- task
`Transport` obyektining nomi `_` bilan **boshlanmaydigan** barcha atribut va metodlarini `ochiq` ro'yxatiga yig'ing va chiqaring.
--- starter
class Transport:
    def __init__(self):
        self.nom = "Avtobus"
        self.tezlik = 60

    def yur(self):
        return "yurdi"

    def toxta(self):
        return "to'xtadi"

t = Transport()
ochiq = []

print(ochiq)
--- checks
assert sorted(ochiq) == ["nom", "tezlik", "toxta", "yur"], f"Hozirgi natija: {ochiq}. dir(t) dan _ bilan boshlanmaydiganlarini oling."
assert "dir(" in _src, "Nomlarni qo'lda yozmang, dir() ishlating."
--- solution
class Transport:
    def __init__(self):
        self.nom = "Avtobus"
        self.tezlik = 60

    def yur(self):
        return "yurdi"

    def toxta(self):
        return "to'xtadi"

t = Transport()
ochiq = [n for n in dir(t) if not n.startswith("_")]

print(ochiq)
--- hints
- dir(t) hamma nomlarni beradi.
- not n.startswith("_") sharti bilan saralang.
--- expected
['nom', 'tezlik', 'toxta', 'yur']
--- task
`korsat(obyekt)` — istalgan obyekt uchun `Klass(atribut=qiymat, ...)` ko'rinishidagi matn qaytarsin. Atributlar `__dict__` tartibida, nomi `_` bilan boshlanganlar **chiqmaydi**, qiymatlar `repr` bilan.

`imzo(f)` — funksiyaning **majburiy** (standart qiymatsiz, `*args`/`**kwargs` emas) parametrlari nomlari ro'yxatini qaytarsin.
--- starter
import inspect

def korsat(obyekt):
    return str(obyekt)

def imzo(f):
    return []

class Xodim:
    def __init__(self, ism, yosh):
        self.ism, self.yosh, self._parol = ism, yosh, "sir"

print(korsat(Xodim("Laylo", 28)))
print(imzo(lambda a, b, c=1, *d, e, **f: 0))
--- checks
class _K:
    def __init__(s): s.a, s._b, s.c = "x", 2, [1]
class _B: pass
assert korsat(_K()) == "_K(a='x', c=[1])", f"Natija: {korsat(_K())}"
assert korsat(_B()) == "_B()", "Atributsiz obyekt: Klass()"
assert imzo(lambda a, b, c=1, *d, e, **f: 0) == ["a", "b", "e"], f"Natija: {imzo(lambda a, b, c=1, *d, e, **f: 0)}"
assert imzo(lambda: 0) == [] and imzo(lambda *, k=None: 0) == [], "Parametr bo'lmasa, bo'sh ro'yxat."
--- solution
import inspect

def korsat(obyekt):
    ichi = ", ".join(f"{k}={v!r}" for k, v in vars(obyekt).items() if not k.startswith("_"))
    return f"{type(obyekt).__name__}({ichi})"

def imzo(f):
    return [
        nom for nom, p in inspect.signature(f).parameters.items()
        if p.default is p.empty and p.kind not in (p.VAR_POSITIONAL, p.VAR_KEYWORD)
    ]

class Xodim:
    def __init__(self, ism, yosh):
        self.ism, self.yosh, self._parol = ism, yosh, "sir"

print(korsat(Xodim("Laylo", 28)))
print(imzo(lambda a, b, c=1, *d, e, **f: 0))
--- hints
- vars(obyekt).items() va type(obyekt).__name__
- Parametrning default va kind xossalarini tekshiring.
--- expected
Xodim(ism='Laylo', yosh=28)
['a', 'b', 'e']
