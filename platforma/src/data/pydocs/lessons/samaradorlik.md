"Avval ishlat, keyin to'g'rila, so'ng tezlashtir". Optimallashtirishning birinchi qoidasi — **o'lchash**: dasturchilar sekin joyni taxmin qilganda ko'pincha adashadi.

## Kichik kodni o'lchash

`timeit` kodni ko'p marta bajaradi. Eng **kichik** natijaga qarang: kattalari tizimdagi boshqa ishlar shovqini.

```python run
import timeit

a = list(range(1000))
usullar = {
    "append": "r = []\nfor x in a: r.append(x * 2)",
    "ifoda": "r = [x * 2 for x in a]",
}
for nom, kod in usullar.items():
    t = min(timeit.repeat(kod, globals={"a": a}, number=200, repeat=3))
    print(f"{nom:<8}{t * 1000:.1f} ms")
```

## Profillash

Butun dasturda qaysi funksiya vaqt olayotganini `cProfile` ko'rsatadi:

```python local
import cProfile, pstats

def takror_bor(a):
    return any(a[i] in a[:i] for i in range(len(a)))      # O(n^2)

def hisobot():
    return takror_bor(list(range(2000)))

p = cProfile.Profile()
p.runcall(hisobot)
pstats.Stats(p).sort_stats("cumulative").print_stats(4)
```

- **ncalls** — chaqiruvlar soni;
- **tottime** — funksiyaning o'zida o'tgan vaqt;
- **cumtime** — u chaqirgan funksiyalar bilan birga.

Butun dastur uchun: `python -m cProfile -s cumulative dastur.py`. Ishlab turgan jarayonni to'xtatmasdan ko'rish uchun `py-spy` bor.

## Algoritm hamma narsadan muhim

Yuqoridagi kodni sozlash 2 marta tezlashtirishi mumkin, algoritmni almashtirish esa yuzlab marta:

```python run
import time

def sekin(a):
    return any(a[i] in a[:i] for i in range(len(a)))

def tez(a):
    return len(set(a)) != len(a)

a = list(range(2000))
for f in (sekin, tez):
    t = time.perf_counter()
    f(a)
    print(f"{f.__name__}: {(time.perf_counter() - t) * 1000:.2f} ms")
```

## Ko'p uchraydigan sekin joylar

| Sekin | Tez | Sababi |
| --- | --- | --- |
| `x in royxat` siklda | oldin `set(royxat)` | O(n) o'rniga O(1) |
| `s += qism` siklda | `"".join(qismlar)` | har safar yangi matn |
| `royxat.pop(0)` | `deque.popleft()` | hamma element suriladi |
| siklda bazaga so'rov | bitta umumiy so'rov | N+1 muammosi |
| `sorted(a)[0]` | `min(a)` | O(n log n) o'rniga O(n) |
| sonlar ustida sikl | NumPy | hisob C da bajariladi |

## Keshlash

Bir xil argument bilan qayta-qayta hisoblanadigan **toza** funksiya uchun:

```python run
from functools import lru_cache

chaqiruv = 0

@lru_cache(maxsize=1000)
def kurs(valyuta):
    global chaqiruv
    chaqiruv += 1
    return {"USD": 12500, "EUR": 13600}[valyuta]

print(sum(kurs(v) for v in ["USD", "EUR"] * 500), chaqiruv)
print(kurs.cache_info())
```

Keshning qiyin savoli — **qachon eskiradi**. Kurs o'zgarsa, `lru_cache` buni bilmaydi: `cache_clear()` yoki muddatli kesh kerak bo'ladi.

## Xotira

Katta ma'lumotni ro'yxatga yig'ish o'rniga generator bilan oqim qilib o'qing:

```python run
import sys
print(sys.getsizeof([x for x in range(100_000)]) > 100 * sys.getsizeof(x for x in range(100_000)))
```

## Tartib

1. Maqsadni son bilan ayting: "sahifa 200 ms ichida ochilsin".
2. Haqiqatga yaqin ma'lumotda **o'lchang**.
3. Eng katta ulushni oling: 5% vaqt oladigan joyni ikki marta tezlashtirish 2.5% beradi.
4. Algoritm va so'rovlar sonini tuzating, keyin kesh, oxirida NumPy, Cython yoki parallellik.
5. Qayta o'lchang. Foyda bo'lmasa, o'zgarishni **qaytaring**: murakkablik ham narx.
--- task
`juftlar_soni(sonlar, maqsad)` yig'indisi `maqsad` ga teng bo'lgan `(i, j)`, `i < j` juftliklar sonini topadi. Hozirgi yechim to'g'ri, lekin **O(n²)**. Uni **O(n)** ga keltiring.
--- starter
def juftlar_soni(sonlar, maqsad):
    soni = 0
    for i in range(len(sonlar)):
        for j in range(i + 1, len(sonlar)):
            if sonlar[i] + sonlar[j] == maqsad:
                soni += 1
    return soni

print(juftlar_soni([1, 5, 3, 3, 3], 6))
--- checks
import time as _t, random as _r
def _s(a, m): return sum(a[i] + a[j] == m for i in range(len(a)) for j in range(i + 1, len(a)))
_g = _r.Random(1)
for _ in range(30):
    _a = [_g.randint(-4, 6) for _ in range(_g.randint(0, 12))]
    assert juftlar_soni(_a, 4) == _s(_a, 4), f"{_a}, maqsad 4: {_s(_a, 4)} bo'lishi kerak, hozir {juftlar_soni(_a, 4)}."
_a = [_i % 1000 for _i in range(5000)]
_b = _t.perf_counter(); juftlar_soni(_a, 999); _b = _t.perf_counter() - _b
assert _b < 0.12, f"5000 elementda {_b * 1000:.0f} ms ketdi: ichma-ich siklni lug'at bilan almashtiring."
--- solution
def juftlar_soni(sonlar, maqsad):
    korilgan, soni = {}, 0
    for x in sonlar:
        soni += korilgan.get(maqsad - x, 0)
        korilgan[x] = korilgan.get(x, 0) + 1
    return soni

print(juftlar_soni([1, 5, 3, 3, 3], 6))
--- hints
- Har bir x uchun oldin nechta (maqsad - x) uchraganini bilish yetarli.
- Uchragan qiymatlar sonini lug'atda saqlang.
--- expected
4
