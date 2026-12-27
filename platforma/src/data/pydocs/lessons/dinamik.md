**Dinamik dasturlash** (DP) nomi qo'rqinchli, g'oyasi oddiy: masalani kichik masalalarga bo'l, har birini **bir marta** yech, javobini eslab qol. Poydevori — rekursiya.

## Rekursiya

Ikki qism shart: **to'xtash sharti** va masalani **kichraytiradigan** qadam.

```python run error
def teskari(s):
    if not s:                       # to'xtash sharti
        return ""
    return teskari(s[1:]) + s[0]

print(teskari("Python"))

def cheksiz(n):
    return cheksiz(n + 1)
cheksiz(0)
```

Har chaqiruv stekda joy oladi, Python'da chuqurlik chegarasi odatda 1000. Oddiy sikl yetadigan joyda rekursiya ishlatmang. U daraxt, ichma-ich tuzilma va variantlarni saralashda foydali.

## Backtracking

Variantni quramiz, davom etamiz, keyin **qaytarib olamiz**. O'rinlashtirish, sudoku, "sakkiz farzin" shunday yechiladi:

```python run
def qism_toplamlar(a):
    natija, joriy = [], []
    def yur(i):
        if i == len(a):
            natija.append(joriy[:])       # nusxa, joriy hali o'zgaradi
            return
        yur(i + 1)                        # a[i] siz
        joriy.append(a[i])
        yur(i + 1)                        # a[i] bilan
        joriy.pop()                       # qaytarib olish
    yur(0)
    return natija

print(qism_toplamlar([1, 2, 3]))
```

`n` elementda 2ⁿ ta variant. Yaroqsiz yo'lni **erta kesish** (pruning) amalda katta farq qiladi:

```python run
def farzinlar(n):
    def yur(qator, ustun, d1, d2):
        if qator == n:
            return 1
        return sum(
            yur(qator + 1, ustun | {u}, d1 | {qator - u}, d2 | {qator + u})
            for u in range(n)
            if u not in ustun and qator - u not in d1 and qator + u not in d2
        )
    return yur(0, frozenset(), frozenset(), frozenset())

print([farzinlar(n) for n in range(1, 8)])
```

## Takroriy hisob

Fibonachchining sodda rekursiyasi bir xil qiymatni qayta-qayta hisoblaydi:

```python run
from functools import cache

soni = 0
def fib(n):
    global soni
    soni += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(20), "chaqiruvlar:", soni)

@cache
def fib2(n):
    return n if n < 2 else fib2(n - 1) + fib2(n - 2)

print(fib2(20), "chaqiruvlar:", fib2.cache_info().misses)
```

`@cache` — **memoizatsiya**: yuqoridan pastga DP. Eksponensial vaqt O(n) ga tushdi.

## DP retsepti

1. **Holat**: javob nimaga bog'liq? `f(i)` nimani anglatishini so'z bilan ayting.
2. **O'tish**: `f(i)` kichikroq holatlardan qanday topiladi?
3. **Asos**: eng kichik holatlar.
4. **Tartib** va javob qayerda.

Misol: qo'shni uylardan olib bo'lmaydi, eng katta yig'indi qancha? `f(i)` — dastlabki `i` ta uydan eng ko'pi. O'tish: `f(i) = max(f(i-1), f(i-2) + a[i-1])`.

```python run
def eng_kop(a):
    oldingi = joriy = 0
    for x in a:
        oldingi, joriy = joriy, max(joriy, oldingi + x)
    return joriy

print(eng_kop([2, 7, 9, 3, 1]), eng_kop([5, 1, 1, 5]))
```

Jadval o'rniga ikki o'zgaruvchi yetdi: xotira O(n) dan O(1) ga tushdi.

## Jadval usuli: xalta masalasi

Sig'imi cheklangan xaltaga qiymati eng katta yuklar. Har yuk ko'pi bilan bir marta:

```python run
def xalta(yuklar, sigim):                 # (og'irlik, qiymat)
    eng = [0] * (sigim + 1)
    for ogir, qiymat in yuklar:
        for s in range(sigim, ogir - 1, -1):      # kattadan kichikka!
            eng[s] = max(eng[s], eng[s - ogir] + qiymat)
    return eng[sigim]

print(xalta([(1, 15), (3, 20), (4, 30)], 4))
```

Ichki sikl teskari yurishi shart. Oldinga yursa, bitta yuk bir necha marta olinadi.

## Ikki o'lchovli: tahrir masofasi

Bir so'zni ikkinchisiga aylantirish uchun kerakli eng kam amal (qo'shish, o'chirish, almashtirish). Imlo tekshiruvchi shunga tayanadi:

```python run
def masofa(a, b):
    oldingi = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        joriy = [i]
        for j, y in enumerate(b, 1):
            joriy.append(min(
                oldingi[j] + 1,                 # o'chirish
                joriy[j - 1] + 1,               # qo'shish
                oldingi[j - 1] + (x != y),      # almashtirish
            ))
        oldingi = joriy
    return oldingi[-1]

print(masofa("kitob", "kitoblar"), masofa("olma", "alma"))
lugat = ["python", "kitob", "kompyuter"]
print(min(lugat, key=lambda s: masofa("pyton", s)))
```

## DP yoki ochko'z usul

**Ochko'z** (greedy) algoritm har qadamda eng yaxshisini oladi va qaytmaydi. Tez, lekin doim to'g'ri emas: tangalar 1, 3, 4 va summa 6 bo'lsa, ochko'z 4+1+1 (uchta) deydi, eng yaxshisi 3+3 (ikkita). Isbotlay olmasangiz, DP ishlating.

> **Suhbatda:** avval sodda rekursiyani yozing, takroriy holatlarni ko'rsating, `@cache` qo'shing, so'ng so'ralsa, jadvalga o'tkazing. To'g'ridan-to'g'ri jadvalga sakrashdan ko'ra bu yo'l ishonchliroq.
--- task
`tangalar(turlar, summa)` — summani yig'ish uchun kerak bo'lgan **eng kam** tanga sonini qaytaring, iloji bo'lmasa `-1`. Har turdan cheksiz bor. Ochko'z usul bu yerda xato beradi.
--- starter
def tangalar(turlar, summa):
    soni = 0
    for t in sorted(turlar, reverse=True):      # ochko'z usul
        soni += summa // t
        summa %= t
    return soni if summa == 0 else -1

print(tangalar([1, 3, 4], 6))
print(tangalar([5, 10], 3))
--- checks
for _t, _s, _j in [([1, 3, 4], 6, 2), ([5, 10], 3, -1), ([2], 0, 0), ([1, 5, 10, 25], 63, 6), ([5, 7], 24, 4), ([4, 6], 7, -1), ([3, 5], 9, 3)]:
    assert tangalar(_t, _s) == _j, f"tangalar({_t}, {_s}) = {_j} bo'lishi kerak, hozir {tangalar(_t, _s)}."
import time as _v
_b = _v.perf_counter()
assert tangalar([1, 7, 13, 29], 5000) == 176, "Katta summada natija noto'g'ri."
assert _v.perf_counter() - _b < 2, "Juda sekin: har summani bir marta hisoblang."
--- solution
def tangalar(turlar, summa):
    eng = [0] + [float("inf")] * summa
    for s in range(1, summa + 1):
        for t in turlar:
            if t <= s:
                eng[s] = min(eng[s], eng[s - t] + 1)
    return eng[summa] if eng[summa] != float("inf") else -1

print(tangalar([1, 3, 4], 6))
print(tangalar([5, 10], 3))
--- hints
- Holat: eng[s] — s summani yig'ish uchun eng kam tanga. Asos: eng[0] = 0.
- O'tish: eng[s] = min(eng[s - t] + 1) barcha t uchun.
--- expected
2
-1
--- task
`qavslar(n)` — `n` juft qavsdan tuziladigan barcha **to'g'ri** ketma-ketliklarni alifbo tartibida qaytaring: `qavslar(2)` → `["(())", "()()"]`. Avval hammasini yasab, keyin saralamang: noto'g'ri yo'lga umuman kirmang.
--- starter
def qavslar(n):
    return []

print(qavslar(3))
--- checks
assert qavslar(1) == ["()"] and qavslar(2) == ["(())", "()()"], f"qavslar(2): {qavslar(2)}"
assert qavslar(3) == ["((()))", "(()())", "(())()", "()(())", "()()()"], f"qavslar(3): {qavslar(3)}"
assert qavslar(0) == [""], "n = 0 da bitta bo'sh ketma-ketlik bor."
assert len(qavslar(8)) == 1430, "qavslar(8) da 1430 ta variant bo'lishi kerak."
--- solution
def qavslar(n):
    natija = []
    def yur(s, ochiq, yopiq):
        if len(s) == 2 * n:
            natija.append(s)
            return
        if ochiq < n:
            yur(s + "(", ochiq + 1, yopiq)
        if yopiq < ochiq:
            yur(s + ")", ochiq, yopiq + 1)
    yur("", 0, 0)
    return natija

print(qavslar(3))
--- hints
- "(" ni ochilganlar n dan kam bo'lsa qo'shish mumkin.
- ")" ni yopilganlar ochilganlardan kam bo'lsa qo'shish mumkin.
--- expected
['((()))', '(()())', '(())()', '()(())', '()()()']
