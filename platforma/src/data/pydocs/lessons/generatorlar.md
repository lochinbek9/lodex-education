**Generator** qiymatlarni birdan emas, so'ralganda **birma-bir** beradi. Oddiy funksiya `return` bilan tugaydi, generator esa `yield` da to'xtab turadi va keyingi safar o'sha joydan davom etadi.

```python run
def sanoq():
    print("  (boshlandi)")
    yield 1
    print("  (davom etdi)")
    yield 2

for son in sanoq():
    print(son)
```

## Nima uchun kerak?

Million element kerak bo'lsa, ro'yxat ularning hammasini xotirada saqlaydi. Generator faqat navbatdagisini hisoblaydi:

```python run
import sys

royxat = [n * n for n in range(100_000)]
gen = (n * n for n in range(100_000))     # yumaloq qavs: generator ifodasi
print("ro'yxat katta:", sys.getsizeof(royxat) > 100_000)
print("generator kichik:", sys.getsizeof(gen) < 1000)
print(sum(gen))
```

## next()

`next()` navbatdagi qiymatni oladi. Qiymatlar tugasa, `StopIteration` xatosi chiqadi. `for` sikli shu xatoni o'zi ushlaydi:

```python run error
def ikkita():
    yield "a"
    yield "b"

g = ikkita()
print(next(g))
print(next(g))
print(next(g, "tugadi"))    # ikkinchi argument: standart qiymat
print(next(g))
```

## Cheksiz generator

Generator dangasa bo'lgani uchun cheksiz ketma-ketlik ham bera oladi. Qayerda to'xtashni chaqiruvchi hal qiladi:

```python run
def juft_sonlar():
    n = 0
    while True:
        yield n
        n += 2

for n in juft_sonlar():
    if n > 10:
        break
    print(n, end=" ")
```

> Generator **bir marta** ishlatiladi. Oxirigacha o'qilgach, u bo'sh bo'ladi. Qayta kerak bo'lsa, yangisini yarating.

## yield from

Boshqa ketma-ketlikning hamma elementini uzatish:

```python run
def hammasi(*royxatlar):
    for r in royxatlar:
        yield from r

print(list(hammasi([1, 2], "ab", (9,))))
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
