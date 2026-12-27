Klasslar asoslarini bilganingizdan keyingi savol: `obj.x` deb yozilganda aslida nima bo'ladi? Django modellari, SQLAlchemy va `dataclass` "sehri" shu darsdagi to'rt mexanizmga qurilgan.

## Atribut qidirish tartibi

`obj.x` shu tartibda qidiriladi:

1. klassda (va ota klasslarda) `x` nomli **ma'lumot deskriptori** — `__set__` metodi bor obyekt, masalan `property`;
2. obyektning o'z `__dict__` lug'ati;
3. klassdagi oddiy atribut yoki funksiya;
4. `__getattr__` metodi, agar yozilgan bo'lsa.

```python run
class A:
    x = "klass"
    @property
    def p(self):
        return "property"

a = A()
a.__dict__["x"] = "obyekt"
a.__dict__["p"] = "obyekt"
print(a.x)      # 2-qadam klass atributidan ustun
print(a.p)      # 1-qadam obyekt lug'atidan ustun
```

`__getattr__` faqat atribut **topilmaganda** chaqiriladi. U obyektni boshqasiga o'rashda ishlatiladi:

```python run
class Kuzatuvchi:
    def __init__(self, ichki):
        self._ichki = ichki
    def __getattr__(self, nom):
        print("so'raldi:", nom)
        return getattr(self._ichki, nom)

k = Kuzatuvchi([3, 1, 2])
k.sort()
print(k.index(3))
```

## Metod — bu ham deskriptor

Klassdagi funksiyada `__get__` bor. `obj.metod` yozilganda u `self` bog'langan **metod** obyektini qaytaradi:

```python run
class A:
    def f(self):
        return "ishladi"

a = A()
print(type(A.__dict__["f"]).__name__, type(a.f).__name__)
print(A.__dict__["f"].__get__(a, A)())
```

## O'z deskriptoringiz

`property` bitta atribut uchun yaxshi. Bir xil tekshiruv ko'p maydonda takrorlansa, deskriptor yoziladi. ORM maydonlari aynan shunday ishlaydi:

```python run
class Musbat:
    def __set_name__(self, egasi, nom):
        self.nom = "_" + nom
    def __get__(self, obyekt, tur=None):
        if obyekt is None:
            return self
        return getattr(obyekt, self.nom)
    def __set__(self, obyekt, qiymat):
        if qiymat <= 0:
            raise ValueError(f"{self.nom[1:]} musbat bo'lsin, keldi: {qiymat}")
        setattr(obyekt, self.nom, qiymat)

class Mahsulot:
    narx = Musbat()
    ogirlik = Musbat()
    def __init__(self, narx, ogirlik):
        self.narx, self.ogirlik = narx, ogirlik

m = Mahsulot(100, 2)
print(m.narx, m.ogirlik)
try:
    m.ogirlik = -1
except ValueError as xato:
    print(xato)
```

## MRO va super()

Ko'p merosda metod qaysi klassdan olinishini **MRO** (method resolution order) belgilaydi. Python C3 algoritmini ishlatadi: quyi klass otasidan oldin, otalar yozilgan tartibda, har biri bir marta.

`super()` "ota klass" emas, **MRO dagi navbatdagi klass** degani:

```python run
class Asos:
    def saqla(self):
        print("Asos")

class Jurnal(Asos):
    def saqla(self):
        print("Jurnal")
        super().saqla()

class Kesh(Asos):
    def saqla(self):
        print("Kesh")
        super().saqla()

class Hujjat(Jurnal, Kesh):
    def saqla(self):
        print("Hujjat")
        super().saqla()

print([k.__name__ for k in Hujjat.__mro__])
Hujjat().saqla()
```

`Jurnal` ichidagi `super()` bu yerda `Asos` ni emas, `Kesh` ni chaqirdi. Shuning uchun aralashma (mixin) klasslar doim `super()` ni chaqirishi kerak.

## __new__ va __init__

`__new__` obyektni **yaratadi**, `__init__` esa tayyorini sozlaydi. `__new__` o'zgarmas turlardan meros olishda kerak:

```python run
class Foiz(float):
    def __new__(cls, qiymat):
        return super().__new__(cls, max(0.0, min(100.0, float(qiymat))))
    def __repr__(self):
        return f"{float(self):g}%"

print(Foiz(140), Foiz(37.5) + 1)
```

## Tenglik va xesh

`__eq__` va `__hash__` birga ishlaydi. Qoida: `a == b` bo'lsa, `hash(a) == hash(b)` bo'lishi **shart**. Aks holda lug'at va to'plam noto'g'ri ishlaydi:

```python run
class Valyuta:
    def __init__(self, kod):
        self.kod = kod.upper()
    def __eq__(self, b):
        return isinstance(b, Valyuta) and self.kod == b.kod
    def __hash__(self):
        return hash(self.kod)

print(len({Valyuta("usd"), Valyuta("USD"), Valyuta("uzs")}))
```

`__eq__` yozilib, `__hash__` yozilmasa, klass xeshlanmaydigan bo'lib qoladi. Xesh faqat **o'zgarmas** maydonlardan hisoblanadi.

## Klassni ro'yxatga olish: __init_subclass__

Quyi klass yaratilganda ishga tushadi. Plagin tizimlari uchun metaklassdan soddaroq yo'l:

```python run
class Eksport:
    turlar = {}
    def __init_subclass__(cls, *, format, **kw):
        super().__init_subclass__(**kw)
        Eksport.turlar[format] = cls

class CsvEksport(Eksport, format="csv"):
    def yoz(self, a): return ",".join(map(str, a))

class TsvEksport(Eksport, format="tsv"):
    def yoz(self, a): return "\t".join(map(str, a))

print(sorted(Eksport.turlar))
print(Eksport.turlar["csv"]().yoz([1, 2, 3]))
```

## Metaklass

Klassning o'zi ham obyekt, uning turi — `type`. `class` ko'rsatmasi `type(nom, otalar, atributlar)` ni chaqiradi. Metaklass shu jarayonga aralashadi:

```python run
Nuqta = type("Nuqta", (), {"x": 0, "chiz": lambda self: f"({self.x})"})
print(Nuqta().chiz(), type(Nuqta).__name__)

class HujjatShart(type):
    def __new__(mcs, nom, otalar, atr):
        for k, v in atr.items():
            if callable(v) and not k.startswith("_") and not v.__doc__:
                raise TypeError(f"{nom}.{k} hujjatsiz")
        return super().__new__(mcs, nom, otalar, atr)

try:
    class Xizmat(metaclass=HujjatShart):
        def ishla(self): pass
except TypeError as xato:
    print(xato)
```

> Amalda metaklass deyarli kerak bo'lmaydi: klass dekoratori yoki `__init_subclass__` odatda yetadi. Uni **tushunish** freymvork kodini o'qish uchun kerak.

## Kompozitsiya

Chuqur meros daraxti o'zgartirishga qiyin. "Bor" munosabatini meros emas, atribut orqali ifodalang: `Buyurtma` da `Tolov` **bor**, u to'lovning bir turi emas. Shunda to'lov usulini almashtirish uchun yangi klass kerak emas, boshqa obyekt berilsa bo'ldi.
--- task
`Tur(kutilgan)` deskriptorini yozing: atributga boshqa turdagi qiymat berilsa, `TypeError` chiqarsin. Xabar: `yosh: int kerak, str berildi`.

- `bool` qiymat `int` maydoniga **o'tmasin**;
- har bir obyekt o'z qiymatini saqlasin;
- klass orqali murojaat (`Xodim.yosh`) deskriptorning o'zini qaytarsin.
--- starter
class Tur:
    def __init__(self, kutilgan):
        self.kutilgan = kutilgan

class Xodim:
    ism = Tur(str)
    yosh = Tur(int)

    def __init__(self, ism, yosh):
        self.ism = ism
        self.yosh = yosh

x = Xodim("Laylo", 28)
print(x.ism, x.yosh)
try:
    x.yosh = "yigirma"
except TypeError as xato:
    print(xato)
--- checks
_a, _b = Xodim("A", 1), Xodim("B", 2)
assert (_a.ism, _a.yosh, _b.ism, _b.yosh) == ("A", 1, "B", 2), "Har bir obyekt o'z qiymatini saqlashi kerak, deskriptorda emas."
def _t(v):
    try:
        _a.yosh = v
    except TypeError as e:
        return str(e)
    return None
assert _t("x") == "yosh: int kerak, str berildi", f"Xabar: {_t('x')}"
assert _t(True) == "yosh: int kerak, bool berildi", "bool qiymat int maydoniga o'tmasin: type(qiymat) ni solishtiring."
assert _a.yosh == 1, "Rad etilgan qiymat saqlanmasin."
assert isinstance(Xodim.yosh, Tur), "Xodim.yosh deskriptorning o'zini qaytarsin."
--- solution
class Tur:
    def __init__(self, kutilgan):
        self.kutilgan = kutilgan

    def __set_name__(self, egasi, nom):
        self.nom = nom

    def __get__(self, obyekt, tur=None):
        if obyekt is None:
            return self
        return obyekt.__dict__[self.nom]

    def __set__(self, obyekt, qiymat):
        if type(qiymat) is not self.kutilgan:
            raise TypeError(f"{self.nom}: {self.kutilgan.__name__} kerak, {type(qiymat).__name__} berildi")
        obyekt.__dict__[self.nom] = qiymat

class Xodim:
    ism = Tur(str)
    yosh = Tur(int)

    def __init__(self, ism, yosh):
        self.ism = ism
        self.yosh = yosh

x = Xodim("Laylo", 28)
print(x.ism, x.yosh)
try:
    x.yosh = "yigirma"
except TypeError as xato:
    print(xato)
--- hints
- __set_name__(self, egasi, nom) atribut nomini beradi.
- Qiymatni obyekt.__dict__[self.nom] da saqlang: ma'lumot deskriptori baribir ustun turadi.
--- expected
Laylo 28
yosh: int kerak, str berildi
