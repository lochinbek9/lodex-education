Python'da "nega ro'yxatim o'zgarib qoldi?" degan savollarning deyarli hammasi bitta modelga borib taqaladi: **nomlar obyektlarga havola qiladi**. Bu darsda obyekt xotirada qanday yashashi, qachon o'chirilishi va bundan qanday amaliy xulosalar chiqishini ko'ramiz. Suhbatlarda eng ko'p so'raladigan mavzulardan biri.

## Obyektning uch xususiyati

Har bir obyektda **identifikator** (`id`), **tur** va **qiymat** bor. Identifikator va tur obyekt umri davomida o'zgarmaydi. Qiymat esa faqat o'zgaruvchan (mutable) turlarda o'zgaradi:

```python run
a = [1, 2]
eski_id = id(a)
a += [3]
print(id(a) == eski_id)      # joyida o'zgardi

t = (1, 2)
eski_id = id(t)
t += (3,)
print(id(t) == eski_id)      # yangi tuple yaratildi
```

Tuple o'zgarmas, lekin **ichidagi havola** o'zgaruvchan obyektga qarashi mumkin:

```python run error
t = ([1], 2)
t[0].append(99)
print(t)
t[0] += [100]     # ro'yxat o'zgaradi, keyin tuple'ga yozish xato beradi
```

Oxirgi satr mashhur suhbat savoli: `+=` avval ro'yxatni joyida kengaytiradi, so'ng natijani `t[0]` ga yozmoqchi bo'ladi. Xato chiqadi, lekin ro'yxat **allaqachon o'zgargan**.

## Argument uzatish

Python "qiymat bo'yicha" ham, "havola bo'yicha" ham uzatmaydi. Aniq nomi — *call by sharing*: funksiya parametri o'sha obyektning yangi nomi bo'ladi.

```python run
def f(a, b):
    a.append(1)      # umumiy obyekt o'zgardi
    b = b + [1]      # b mahalliy nomi yangi obyektga o'tdi

x, y = [], []
f(x, y)
print(x, y)
```

## Havolalar sanog'i

CPython har bir obyektga nechta havola borligini sanaydi. Sanoq nolga tushishi bilan obyekt **darhol** o'chiriladi:

```python run
import weakref

class Ulanish:
    pass

u = Ulanish()
weakref.finalize(u, print, "obyekt o'chirildi")
ikkinchi = u
del u
print("hali bitta havola bor")
ikkinchi = None
print("dastur davom etmoqda")
```

`del` obyektni emas, **nomni** o'chiradi. Obyekt oxirgi havola yo'qolganda ketadi. Faylni yopish kabi muhim ishni bunga ishonib topshirmang: boshqa amalga oshirishlarda (PyPy) o'chirish kechikadi. Buning uchun `with` bor.

## Siklik havolalar va axlat yig'uvchi

Ikki obyekt bir-biriga qarasa, sanoq hech qachon nolga tushmaydi. Ularni davriy ishlaydigan **siklik axlat yig'uvchi** (`gc`) topadi:

```python run
import gc, weakref

class Tugun:
    pass

gc.disable()
a, b = Tugun(), Tugun()
a.juft, b.juft = b, a
kuzat = weakref.ref(a)
del a, b
print("del dan keyin tirik:", kuzat() is not None)
gc.collect()
print("gc dan keyin tirik: ", kuzat() is not None)
gc.enable()
```

## Zaif havolalar

`weakref` obyektni ushlab turmaydi. Kesh va "ota-bola" bog'lanishlarida xotira oqishining oldini oladi:

```python run
import weakref

class Rasm:
    def __init__(self, nom):
        self.nom = nom

kesh = weakref.WeakValueDictionary()
r = Rasm("logo")
kesh["logo"] = r
print("logo" in kesh)
del r
print("logo" in kesh)      # boshqa hech kim ishlatmayapti
```

## Xotira qayerda oqadi

Python'da ham xotira oqishi mumkin: obyekt keraksiz, lekin unga havola qolgan. Odatiy sabablar:

- cheksiz o'sadigan modul darajasidagi lug'at yoki ro'yxat;
- chegarasiz `lru_cache(maxsize=None)`;
- metodga qo'yilgan `lru_cache`: u `self` ni ushlab turadi;
- ro'yxatdan o'chirilmagan hodisa tinglovchilari.

Topish uchun `tracemalloc` ishlatiladi:

```python run
import tracemalloc

tracemalloc.start()
katta = [str(i) * 10 for i in range(20_000)]
joriy, eng_kop = tracemalloc.get_traced_memory()
tracemalloc.stop()
print(joriy > 500_000, eng_kop >= joriy)
```

## __slots__

Oddiy obyekt atributlarini lug'atda saqlaydi. Millionlab kichik obyekt kerak bo'lsa, `__slots__` lug'atni qat'iy maydonlarga almashtirib, xotirani tejaydi:

```python run
import sys

class Oddiy:
    def __init__(self, x, y):
        self.x, self.y = x, y

class Tejamkor:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

a, b = Oddiy(1, 2), Tejamkor(1, 2)
print(sys.getsizeof(a) + sys.getsizeof(a.__dict__) > sys.getsizeof(b))
try:
    b.z = 3
except AttributeError as xato:
    print("yangi atribut qo'shib bo'lmaydi")
```

## Qayta ishlatiladigan obyektlar

CPython kichik butun sonlarni (kamida -5 dan 256 gacha) va ko'plab matnlarni oldindan yaratib, qayta ishlatadi. Bu **amalga oshirish tafsiloti**: `a is b` ba'zi sonlarda rost chiqishi mumkin, lekin dastur bunga tayanmasligi kerak.

> **Suhbatda:** "Python xotirani qanday boshqaradi?" Qisqa javob: havolalar sanog'i asosiy mexanizm, siklik havolalar uchun avlodlarga asoslangan yig'uvchi bor, kichik obyektlar uchun alohida ajratuvchi (pymalloc) ishlaydi.
--- task
`chuqur_nusxa(x)` funksiyasini **`copy` modulisiz** yozing. U ichma-ich `list`, `dict` va `tuple` larni nusxalaydi, boshqa obyektlarni o'zicha qaytaradi.

Asosiy talab: bitta obyekt bir necha joyda uchrasa, nusxada ham u **bitta** obyekt bo'lib qolsin. Siklik ro'yxat (`a.append(a)`) ham ishlashi kerak.
--- starter
def chuqur_nusxa(x, korilgan=None):
    return x

umumiy = [1, 2]
asl = {"a": umumiy, "b": umumiy, "t": (umumiy, 3)}
n = chuqur_nusxa(asl)
umumiy.append(99)
print(n)
print(n["a"] is n["b"])
--- checks
assert "import copy" not in _src and "from copy" not in _src, "copy modulisiz yozing."
_u = [1]
_a = {"a": _u, "b": [_u, {"c": _u}], "t": (_u, 3)}
_n = chuqur_nusxa(_a)
assert _n == _a and _n is not _a and _n["a"] is not _u, "Nusxa qiymati teng, lekin obyektlari yangi bo'lishi kerak."
_u.append(2)
assert _n["a"] == [1] and _n["b"][1]["c"] == [1] and _n["t"][0] == [1], "Asl o'zgarganda nusxa o'zgarmasin."
assert _n["a"] is _n["b"][0] is _n["b"][1]["c"], "Umumiy obyekt nusxada ham bitta bo'lib qolsin: id bo'yicha eslab qoling."
_s = [1]; _s.append(_s)
try:
    _k = chuqur_nusxa(_s)
except RecursionError:
    raise AssertionError("Siklik ro'yxatda cheksiz rekursiya: nusxani to'ldirishdan OLDIN eslab qoling.")
assert _k is not _s and _k[1] is _k, "Siklik ro'yxat nusxasi o'ziga qarashi kerak."
--- solution
def chuqur_nusxa(x, korilgan=None):
    if korilgan is None:
        korilgan = {}
    if id(x) in korilgan:
        return korilgan[id(x)]
    if isinstance(x, list):
        n = korilgan[id(x)] = []
        for e in x:
            n.append(chuqur_nusxa(e, korilgan))
        return n
    if isinstance(x, dict):
        n = korilgan[id(x)] = {}
        for k, v in x.items():
            n[k] = chuqur_nusxa(v, korilgan)
        return n
    if isinstance(x, tuple):
        n = korilgan[id(x)] = tuple(chuqur_nusxa(e, korilgan) for e in x)
        return n
    return x

umumiy = [1, 2]
asl = {"a": umumiy, "b": umumiy, "t": (umumiy, 3)}
n = chuqur_nusxa(asl)
umumiy.append(99)
print(n)
print(n["a"] is n["b"])
--- hints
- korilgan lug'atida id(asl) -> nusxa juftligini saqlang.
- Bo'sh ro'yxatni avval lug'atga yozing, keyin elementlarini to'ldiring: sikl shunda to'xtaydi.
--- expected
{'a': [1, 2], 'b': [1, 2], 't': ([1, 2], 3)}
True
