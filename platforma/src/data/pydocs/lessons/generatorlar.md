**Generator** — qiymatlarni birdan emas, so'ralganda **birma-bir** beradigan funksiya. Uni yozish oson, tushunish esa biroz qiyinroq: `return` funksiyani tugatadi, `yield` esa uni **to'xtatib turadi**. Mahalliy o'zgaruvchilar va joriy o'rin saqlanadi, keyingi so'rovda bajarilish o'sha joydan davom etadi.

```python run
import random

def lotereya():
    for _ in range(6):
        yield random.randint(1, 40)     # 1 dan 40 gacha 6 ta son
    yield random.randint(1, 15)         # yettinchisi 1 dan 15 gacha

for son in lotereya():
    print("Navbatdagi son:", son)
```

## Bajarilish tartibi

Generator funksiyani chaqirish uning kodini **ishga tushirmaydi**, faqat generator obyektini yaratadi. Kod birinchi `next()` da boshlanadi:

```python run
def sanoq():
    print("  boshlandi")
    yield 1
    print("  davom etdi")
    yield 2
    print("  tugayapti")

g = sanoq()
print("hali hech narsa bo'lmadi:", type(g).__name__)
print(next(g))
print(next(g))
print(next(g, "qiymat qolmadi"))
```

Qiymatlar tugaganda `StopIteration` chiqadi. `for` uni o'zi ushlaydi:

```python run error
g = (x for x in [1])
print(next(g))
next(g)
```

## Iterator protokoli

`for` ishlaydigan obyektlar ikki xil:

- **iterable** — `__iter__()` metodi bor, undan iterator olinadi: ro'yxat, matn, lug'at;
- **iterator** — `__next__()` metodi ham bor, joriy o'rnini eslaydi: fayl, generator, `zip` natijasi.

Generator shu protokolning tayyor amalga oshirilishi. Uni qo'lda yozsak, qancha kod kerakligini solishtiring:

```python run
class Orqaga:
    def __init__(self, n):
        self.n = n
    def __iter__(self):
        return self
    def __next__(self):
        if self.n == 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

def orqaga(n):
    while n:
        yield n
        n -= 1

print(list(Orqaga(3)), list(orqaga(3)))
```

## Xotira

Ro'yxat hamma elementni saqlaydi, generator esa faqat joriy holatni. Yig'indi kabi bir martalik hisobda ro'yxat ortiqcha. Yumaloq qavsli yozuv — **generator ifodasi**:

```python run
import sys

royxat = [n * n for n in range(100_000)]
gen = (n * n for n in range(100_000))
print(f"ro'yxat: {sys.getsizeof(royxat):,} bayt")
print(f"generator: {sys.getsizeof(gen):,} bayt")
print(sum(n * n for n in range(100_000)))     # ichki qavs shart emas
```

## Bir martalik

Generator oxirigacha o'qilgach, bo'shab qoladi va qayta boshlanmaydi. Bu eng ko'p uchraydigan xato:

```python run
g = (x for x in [3, 1, 2])
print(max(g))
print(list(g))              # bo'sh
```

Natija bir necha marta kerak bo'lsa, uni ro'yxatga oling yoki generatorni qayta yarating. `len(g)` va `g[0]` ham ishlamaydi.

## Cheksiz ketma-ketlik

```python run
from itertools import islice, takewhile

def tub_sonlar():
    topilgan = []
    n = 2
    while True:
        if all(n % p for p in topilgan if p * p <= n):
            topilgan.append(n)
            yield n
        n += 1

print(list(islice(tub_sonlar(), 10)))
print(list(takewhile(lambda p: p < 20, tub_sonlar())))
```

## Quvur (pipeline)

Generatorlar ketma-ket ulanadi: har bir satr butun zanjirdan o'tadi, keyin navbatdagisi olinadi. Shu usulda xotiraga sig'maydigan fayllar ham qayta ishlanadi:

```python run
jurnal = ["INFO start", "ERROR disk to'ldi", "INFO ok", "ERROR tarmoq uzildi"]

def oqi(satrlar):
    for s in satrlar:
        yield s.split(maxsplit=1)

def xatolar(yozuvlar):
    for daraja, matn in yozuvlar:
        if daraja == "ERROR":
            yield matn

for x in xatolar(oqi(jurnal)):
    print(x)
```

## yield from

Boshqa iterable'ning hamma qiymatini uzatadi, ichma-ich tuzilmalarda qulay:

```python run
def yoy(a):
    for x in a:
        if isinstance(x, list):
            yield from yoy(x)
        else:
            yield x

print(list(yoy([1, [2, [3, 4]], 5])))
```

## send()

`yield` — ifoda ham: `send()` generatorga tashqaridan qiymat uzatadi. Bu **korutina**lar g'oyasining boshlanishi, `async`/`await` ham shundan o'sib chiqqan:

```python run
def ortacha():
    jami = soni = 0
    natija = None
    while True:
        qiymat = yield natija
        jami += qiymat
        soni += 1
        natija = jami / soni

o = ortacha()
next(o)                  # birinchi yield gacha yetkazish
print(o.send(10), o.send(20), o.send(60))
```
--- task
Fibonachchi ketma-ketligini qaytaradigan `fib()` generatorini yozing. Birinchi ikki son `1` va `1`, har bir keyingisi oldingi ikkitasining yig'indisi: 1, 1, 2, 3, 5, 8, …
--- starter
def fib():
    yield 1

# Tekshirish uchun: birinchi 10 tasini chiqaradi
sanoq = 0
for n in fib():
    print(n)
    sanoq += 1
    if sanoq == 10:
        break
--- checks
import types as _t, itertools as _i
assert isinstance(fib(), _t.GeneratorType), "fib() generator bo'lishi kerak: yield ishlating."
_f = list(_i.islice(fib(), 12))
assert _f[:2] == [1, 1], "Birinchi ikki son 1 va 1 bo'lishi kerak."
assert _f == [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], f"Hozirgi ketma-ketlik: {_f}"
--- solution
def fib():
    a, b = 1, 1
    while True:
        yield a
        a, b = b, a + b

sanoq = 0
for n in fib():
    print(n)
    sanoq += 1
    if sanoq == 10:
        break
--- hints
- Ikki o'zgaruvchi saqlang: a, b = 1, 1
- Cheksiz siklda yield a, keyin a, b = b, a + b
--- expected
1
1
2
3
5
8
13
21
34
55
--- task
Generatorlardan **quvur** yig'ing. Jurnal juda katta, xotiraga yuklanmaydi:

- `toza(satrlar)` — chetidagi bo'sh joylarni olib, bo'sh satrlarni o'tkazib yuboradi;
- `xatolar(satrlar)` — faqat `ERROR ` bilan boshlanganlarning matnini (`ERROR ` siz) beradi;
- `birinchi(n, ketma_ketlik)` — dastlabki `n` tasini beradi va manbadan **ortiqcha element o'qimaydi**.
--- starter
def toza(satrlar):
    return [s.strip() for s in satrlar]

def xatolar(satrlar):
    return satrlar

def birinchi(n, ketma_ketlik):
    return list(ketma_ketlik)[:n]

jurnal = ["INFO boshlandi\n", "\n", "ERROR baza yo'q\n", "ERROR disk to'ldi\n", "INFO tugadi\n"]
print(list(birinchi(1, xatolar(toza(jurnal)))))
--- checks
import types as _ty
for _f, _g in [("toza", toza([])), ("xatolar", xatolar([])), ("birinchi", birinchi(1, []))]:
    assert isinstance(_g, _ty.GeneratorType), f"{_f} generator bo'lsin (yield)."
assert list(toza([" a \n", "\n", "b"])) == ["a", "b"], "toza noto'g'ri ishlayapti."
assert list(xatolar(["INFO x", "ERROR a b", "XERROR c"])) == ["a b"], "xatolar faqat boshidagi 'ERROR ' ni olsin."
_n = [0]
def _m():
    while True:
        _n[0] += 1
        yield f"ERROR {_n[0]}\n"
assert list(birinchi(3, xatolar(toza(_m())))) == ["1", "2", "3"], "Cheksiz manba bilan ham ishlasin."
assert _n[0] == 3, f"Faqat 3 ta satr o'qilishi kerak edi, {_n[0]} ta o'qildi."
_n[0] = 0
assert list(birinchi(0, _m())) == [] and _n[0] == 0, "n = 0 da hech narsa o'qilmasin."
assert list(birinchi(5, iter([1, 2]))) == [1, 2], "Manba qisqa bo'lsa, xato chiqmasin."
--- solution
def toza(satrlar):
    for s in satrlar:
        if s := s.strip():
            yield s

def xatolar(satrlar):
    for s in satrlar:
        if s.startswith("ERROR "):
            yield s.removeprefix("ERROR ")

def birinchi(n, ketma_ketlik):
    if n <= 0:
        return
    for i, x in enumerate(ketma_ketlik, 1):
        yield x
        if i == n:
            return

jurnal = ["INFO boshlandi\n", "\n", "ERROR baza yo'q\n", "ERROR disk to'ldi\n", "INFO tugadi\n"]
print(list(birinchi(1, xatolar(toza(jurnal)))))
--- hints
- Har funksiya manbani for bilan o'qib, kerakligini yield qiladi.
- birinchi da n-elementni bergandan keyin darhol to'xtang, yana birini so'ramang.
--- expected
["baza yo'q"]
