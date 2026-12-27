**Obyekt** ma'lumot (atributlar) va u bilan ishlaydigan funksiyalarni (metodlar) birlashtiradi. **Klass** — obyekt yasash uchun qolip. Klass ma'lumot va qoidalar bir joyda turishi kerak bo'lganda foydali: masalan, hisob raqami qoldig'i manfiy bo'lmasligi lozim.

```python run
class Hisob:
    valyuta = "UZS"                       # klass atributi: umumiy

    def __init__(self, egasi, qoldiq=0):
        self.egasi = egasi                # obyekt atributlari: har birida alohida
        self.qoldiq = qoldiq

    def toldir(self, summa):
        if summa <= 0:
            raise ValueError("summa musbat bo'lishi kerak")
        self.qoldiq += summa

a = Hisob("Karimova")
b = Hisob("Aliyev", 500_000)
a.toldir(200_000)
print(a.egasi, a.qoldiq, a.valyuta)
print(b.egasi, b.qoldiq)
```

`Hisob("Karimova")` yangi obyekt yaratadi va uni `__init__` ga uzatadi. `__init__` obyektni **sozlaydi**, uni yaratmaydi va hech narsa qaytarmaydi.

## self nima

`self` — metod chaqirilgan obyektning o'zi. Python `a.toldir(5)` ni `Hisob.toldir(a, 5)` ga aylantiradi. `self` kalit so'z emas, lekin hamma amal qiladigan odat:

```python run
class Sanoq:
    def __init__(self):
        self.n = 0
    def oshir(self):
        self.n += 1
        return self          # chaqiruvlarni zanjir qilish imkoni

s = Sanoq()
s.oshir()
Sanoq.oshir(s)
print(s.oshir().n)
```

## Klass va obyekt atributi

Atribut avval obyektdan, topilmasa klassdan qidiriladi. Obyektga yozilsa, yangi atribut paydo bo'ladi va klassdagisini **to'sadi**. O'zgaruvchan klass atributi esa hammaga umumiy:

```python run
class Guruh:
    talabalar = []                 # xato: barcha guruhlarga bitta ro'yxat
    def __init__(self, nom):
        self.nom = nom

g1, g2 = Guruh("A"), Guruh("B")
g1.talabalar.append("Ali")
print(g2.talabalar)

g1.talabalar = ["Laylo"]           # endi g1 ning o'z atributi bor
print(g2.talabalar, vars(g1))
```

Ro'yxat va lug'atlarni `__init__` ichida yarating.

## Maxsus metodlar

Ikki tomonida `__` bor metodlar obyektni tilning o'ziga ulaydi: `print()`, `==`, `+`, `len()`, `in`, `for` shular orqali ishlaydi.

| Metod | Qachon chaqiriladi |
| --- | --- |
| `__repr__` | `repr(x)`, REPL, xato qidirish |
| `__str__` | `print(x)`, `str(x)` |
| `__eq__`, `__lt__` | `==`, `<` |
| `__add__`, `__mul__` | `+`, `*` |
| `__len__`, `__getitem__`, `__contains__` | `len(x)`, `x[i]`, `in` |
| `__enter__`, `__exit__` | `with` |

```python run
class Vektor:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __repr__(self):
        return f"Vektor({self.x}, {self.y})"
    def __eq__(self, boshqa):
        if not isinstance(boshqa, Vektor):
            return NotImplemented
        return (self.x, self.y) == (boshqa.x, boshqa.y)
    def __add__(self, boshqa):
        return Vektor(self.x + boshqa.x, self.y + boshqa.y)
    def __abs__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

v = Vektor(3, 4)
print(v + Vektor(1, 1), abs(v), v == Vektor(3, 4))
```

`__eq__` yozilsa, obyekt standart holatda lug'at kaliti bo'la olmaydi: kerak bo'lsa, `__hash__` ham yoziladi.

## Inkapsulyatsiya va property

Python'da `private` yo'q. `_nom` — "ichki, tashqaridan tegmang" degan kelishuv. `@property` atributni o'qish va yozishga tekshiruv qo'shadi, tashqi ko'rinish esa oddiy atributligicha qoladi:

```python run
class Mahsulot:
    def __init__(self, nom, narx):
        self.nom = nom
        self.narx = narx             # setter orqali o'tadi

    @property
    def narx(self):
        return self._narx

    @narx.setter
    def narx(self, qiymat):
        if qiymat < 0:
            raise ValueError("narx manfiy bo'lmaydi")
        self._narx = qiymat

    @property
    def qqs_bilan(self):
        return round(self._narx * 1.12, 2)

m = Mahsulot("Monitor", 200)
print(m.narx, m.qqs_bilan)
try:
    m.narx = -5
except ValueError as xato:
    print("Rad etildi:", xato)
```

## classmethod va staticmethod

`@classmethod` klassning o'zini oladi va ko'pincha **muqobil konstruktor** bo'ladi. `@staticmethod` hech narsa olmaydi, u klassga mazmunan tegishli oddiy funksiya:

```python run
class Sana:
    def __init__(self, yil, oy, kun):
        self.yil, self.oy, self.kun = yil, oy, kun

    @classmethod
    def matndan(cls, matn):
        return cls(*map(int, matn.split("-")))

    @staticmethod
    def kabisa(yil):
        return yil % 4 == 0 and (yil % 100 != 0 or yil % 400 == 0)

s = Sana.matndan("2028-02-29")
print(s.yil, s.oy, s.kun, Sana.kabisa(s.yil))
```

## Meros va polimorfizm

Quyi klass ota klass imkoniyatini oladi, qayta yozadi yoki kengaytiradi. `super()` navbatdagi klassga murojaat qiladi:

```python run
class Xodim:
    def __init__(self, ism, maosh):
        self.ism, self.maosh = ism, maosh
    def oylik(self):
        return self.maosh

class Menejer(Xodim):
    def __init__(self, ism, maosh, jamoa):
        super().__init__(ism, maosh)
        self.jamoa = jamoa
    def oylik(self):
        return super().oylik() + 200 * self.jamoa

for x in [Xodim("Ali", 4000), Menejer("Laylo", 6000, 5)]:
    print(type(x).__name__, x.ism, x.oylik())     # bir xil chaqiruv, turli xatti-harakat
print(issubclass(Menejer, Xodim), [k.__name__ for k in Menejer.__mro__])
```

Meros "**-dir**" munosabati uchun: menejer — xodim**dir**. "Bor" munosabatida obyektni atribut qilib saqlang (kompozitsiya): mashinaning dvigateli **bor**.

Python'da meros shart ham emas. Kerakli metodi bor har qanday obyekt mos keladi — bu **duck typing**.

## Abstrakt klass

Quyi klasslar bajarishi shart bo'lgan interfeysni belgilaydi:

```python run error
from abc import ABC, abstractmethod

class Tolov(ABC):
    @abstractmethod
    def yubor(self, summa): ...

class Karta(Tolov):
    def yubor(self, summa):
        return f"karta orqali {summa}"

print(Karta().yubor(100))
Tolov()                     # yubor() yozilmagan klassdan obyekt chiqmaydi
```

## dataclass

Asosiy vazifasi ma'lumot saqlash bo'lgan klass uchun `__init__`, `__repr__`, `__eq__` avtomatik yaratiladi:

```python run
from dataclasses import dataclass, field

@dataclass
class Buyurtma:
    raqam: int
    mijoz: str
    qatorlar: list = field(default_factory=list)

    def jami(self):
        return sum(narx * soni for narx, soni in self.qatorlar)

b = Buyurtma(17, "Karimova", [(120, 2), (45, 10)])
print(b)
print(b.jami(), b == Buyurtma(17, "Karimova", [(120, 2), (45, 10)]))
```

O'zgarmas yozuv kerak bo'lsa, `@dataclass(frozen=True)` yoziladi.
--- task
`BankHisob` klassini yozing:

- `BankHisob(egasi, qoldiq=0)` — boshlang'ich qoldiq bilan yaratiladi;
- `qoldiq` — faqat **o'qiladigan** `property`: `h.qoldiq = 5` xato berishi kerak;
- `kirim(summa)` va `chiqim(summa)` — qoldiqni o'zgartiradi. Summa musbat bo'lmasa yoki mablag' yetmasa, `ValueError`;
- `print(h)` — `Karimova: 700` ko'rinishida chiqarsin.

So'ng undan meros olgan `KreditHisob(egasi, qoldiq=0, limit=0)` ni yozing: undan `limit` gacha **minusga** chiqish mumkin.
--- starter
class BankHisob:
    def __init__(self, egasi, qoldiq=0):
        self.egasi = egasi

class KreditHisob(BankHisob):
    pass

# Tayyor bo'lgach, izohlarni olib tashlang:
# h = BankHisob("Karimova", 500)
# h.kirim(300)
# h.chiqim(100)
# print(h)
# k = KreditHisob("Aliyev", 100, limit=1000)
# k.chiqim(600)
# print(k)
--- checks
def _xato(f, *a):
    try:
        f(*a)
    except ValueError:
        return True
    return False
_h = BankHisob("A", 100)
assert _h.qoldiq == 100 and BankHisob("B").qoldiq == 0, "qoldiq property'si joriy qoldiqni qaytarsin, standart qiymati 0."
_h.kirim(50); _h.chiqim(30)
assert _h.qoldiq == 120, f"100 + 50 - 30 = 120 bo'lishi kerak, hozir {_h.qoldiq}."
assert str(_h) == "A: 120", f"str(h) natijasi «A: 120» bo'lsin, hozir «{_h}»: __str__ yozing."
try:
    _h.qoldiq = 5
    raise AssertionError("qoldiq faqat o'qiladigan bo'lsin: setter'siz @property ishlating.")
except AttributeError:
    pass
assert _xato(_h.kirim, 0) and _xato(_h.kirim, -5) and _xato(_h.chiqim, -5), "Musbat bo'lmagan summa uchun ValueError chiqaring."
assert _xato(_h.chiqim, 121) and _h.qoldiq == 120, "Mablag' yetmasa ValueError chiqsin va qoldiq o'zgarmasin."
assert issubclass(KreditHisob, BankHisob), "KreditHisob BankHisob dan meros olsin."
_k = KreditHisob("K", 100, limit=50)
_k.chiqim(150)
assert _k.qoldiq == -50, f"Limit 50 bo'lsa, 100 dan 150 yechish mumkin: qoldiq -50, hozir {_k.qoldiq}."
assert _xato(_k.chiqim, 1) and _xato(_k.chiqim, -1), "Limitdan oshganda va manfiy summada ValueError chiqsin."
assert _out.strip().splitlines() == ["Karimova: 700", "Aliyev: -500"], "Oxiridagi izohlarni olib tashlang."
--- solution
class BankHisob:
    def __init__(self, egasi, qoldiq=0):
        self.egasi = egasi
        self._qoldiq = qoldiq

    @property
    def qoldiq(self):
        return self._qoldiq

    def _eng_kop(self):
        return self._qoldiq

    def kirim(self, summa):
        if summa <= 0:
            raise ValueError("summa musbat bo'lsin")
        self._qoldiq += summa

    def chiqim(self, summa):
        if summa <= 0:
            raise ValueError("summa musbat bo'lsin")
        if summa > self._eng_kop():
            raise ValueError("mablag' yetarli emas")
        self._qoldiq -= summa

    def __str__(self):
        return f"{self.egasi}: {self.qoldiq}"

class KreditHisob(BankHisob):
    def __init__(self, egasi, qoldiq=0, limit=0):
        super().__init__(egasi, qoldiq)
        self.limit = limit

    def _eng_kop(self):
        return self._qoldiq + self.limit

h = BankHisob("Karimova", 500)
h.kirim(300)
h.chiqim(100)
print(h)
k = KreditHisob("Aliyev", 100, limit=1000)
k.chiqim(600)
print(k)
--- hints
- Qoldiqni self._qoldiq da saqlang, @property bilan qaytaring.
- Yechish mumkin bo'lgan summani alohida metodga oling, KreditHisob faqat shuni qayta yozadi.
- super().__init__(egasi, qoldiq) ni chaqirishni unutmang.
--- expected
Karimova: 700
Aliyev: -500
--- task
Oddiy kasr `Kasr(surat, maxraj)` klassini yozing (`fractions` siz):

- har doim qisqartirilgan, ishora suratda: `Kasr(2, -4)` → `-1/2`;
- `+`, `*`, `==`, `<` ishlaydi, `int` bilan ham: `Kasr(1, 2) + 1`, `1 + Kasr(1, 2)`;
- `str()` — `3/4`, maxraj 1 bo'lsa `3`;
- maxraj 0 bo'lsa `ZeroDivisionError`; teng kasrlar `set` da bitta bo'lsin.
--- starter
from math import gcd

class Kasr:
    def __init__(self, surat, maxraj=1):
        self.surat = surat
        self.maxraj = maxraj

    def __str__(self):
        return f"{self.surat}/{self.maxraj}"

print(Kasr(2, -4), Kasr(6, 3))
--- checks
assert "fractions" not in _src, "fractions modulisiz yozing."
assert [str(Kasr(*x)) for x in [(2, -4), (6, 3), (0, 5), (3, 4)]] == ["-1/2", "2", "0", "3/4"], f"Qisqartirish: {[str(Kasr(*x)) for x in [(2, -4), (6, 3), (0, 5), (3, 4)]]}"
def _s(f, izoh):
    try:
        return f()
    except TypeError:
        raise AssertionError(izoh)
assert _s(lambda: str(Kasr(1, 2) + Kasr(1, 3)), "+ ishlamayapti: __add__ yozing.") == "5/6", "1/2 + 1/3 = 5/6"
assert _s(lambda: str(Kasr(2, 3) * Kasr(3, 4)), "* ishlamayapti: __mul__ yozing.") == "1/2", "2/3 * 3/4 = 1/2"
assert _s(lambda: str(Kasr(1, 2) + 1), "int bilan qo'shish ishlamayapti.") == "3/2" and _s(lambda: str(1 + Kasr(1, 2)), "1 + Kasr uchun __radd__ kerak.") == "3/2", "int bilan qo'shish: 3/2"
assert _s(lambda: str(2 * Kasr(1, 4)), "2 * Kasr uchun __rmul__ kerak.") == "1/2", "2 * 1/4 = 1/2"
assert Kasr(1, 2) == Kasr(2, 4) and Kasr(4, 2) == 2 and Kasr(1, 2) != "a", "Tenglik noto'g'ri."
assert _s(lambda: Kasr(-1, 2) < Kasr(1, 3) and not Kasr(1, 2) < Kasr(1, 2), "< ishlamayapti: __lt__ yozing."), "Taqqoslash noto'g'ri."
assert _s(lambda: len({Kasr(1, 2), Kasr(2, 4)}), "Klass xeshlanmayapti: __hash__ yozing.") == 1, "Teng kasrlarning xeshi bir xil bo'lsin."
try:
    Kasr(1, 0); raise AssertionError("Maxraj 0 bo'lsa, ZeroDivisionError chiqsin.")
except ZeroDivisionError: pass
--- solution
from math import gcd

class Kasr:
    def __init__(self, surat, maxraj=1):
        if maxraj == 0:
            raise ZeroDivisionError("maxraj nol")
        b = gcd(surat, maxraj) * (-1 if maxraj < 0 else 1)
        self.surat = surat // b
        self.maxraj = maxraj // b

    def __str__(self):
        return str(self.surat) if self.maxraj == 1 else f"{self.surat}/{self.maxraj}"

    @staticmethod
    def _kasr(x):
        if isinstance(x, Kasr):
            return x
        return Kasr(x) if isinstance(x, int) else None

    def __add__(self, b):
        b = self._kasr(b)
        if b is None:
            return NotImplemented
        return Kasr(self.surat * b.maxraj + b.surat * self.maxraj, self.maxraj * b.maxraj)

    def __mul__(self, b):
        b = self._kasr(b)
        if b is None:
            return NotImplemented
        return Kasr(self.surat * b.surat, self.maxraj * b.maxraj)

    __radd__ = __add__
    __rmul__ = __mul__

    def __eq__(self, b):
        b = self._kasr(b)
        if b is None:
            return NotImplemented
        return (self.surat, self.maxraj) == (b.surat, b.maxraj)

    def __lt__(self, b):
        b = self._kasr(b)
        if b is None:
            return NotImplemented
        return self.surat * b.maxraj < b.surat * self.maxraj

    def __hash__(self):
        return hash(self.surat) if self.maxraj == 1 else hash((self.surat, self.maxraj))

print(Kasr(2, -4), Kasr(6, 3))
--- hints
- __init__ da gcd ga bo'ling va ishorani suratga o'tkazing: qolgan metodlar soddalashadi.
- Notanish turda NotImplemented qaytaring, xato chiqarmang.
- __radd__ = __add__, __rmul__ = __mul__.
--- expected
-1/2 2
