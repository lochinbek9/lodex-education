**NumPy** — Python'dagi ilmiy hisoblashlarning asosi. Pandas, SciPy, scikit-learn va boshqa ko'plab kutubxonalar uning massivlariga tayanadi. Asosiy turi — `ndarray`, ya'ni **bir xil turdagi** elementlardan iborat ko'p o'lchamli massiv.

> Birinchi ishga tushirishda NumPy brauzerga yuklanadi, bu biroz vaqt oladi. Kompyuterda: `python -m pip install numpy`.

```python run
import numpy as np

boy = [1.87, 1.87, 1.82, 1.91, 1.90, 1.85]
vazn = [81.65, 97.52, 95.25, 92.98, 86.18, 88.45]

np_boy = np.array(boy)
np_vazn = np.array(vazn)
print(type(np_boy))
print(np_boy.shape, np_boy.ndim, np_boy.dtype)
```

## Nega ro'yxat yetarli emas

Python ro'yxati har bir elementi alohida obyekt bo'lgan havolalarni saqlaydi. NumPy massivi esa sonlarni xotirada **yonma-yon** joylaydi va amallarni C tilida yozilgan sikllarda bajaradi. Natijada sonli hisob odatda o'nlab marta tezlashadi:

```python run
import time
import numpy as np

n = 1_000_000
royxat = list(range(n))
massiv = np.arange(n, dtype=np.float64)

t = time.perf_counter(); a = sum([x * x for x in royxat]); t1 = time.perf_counter() - t
t = time.perf_counter(); b = (massiv * massiv).sum(); t2 = time.perf_counter() - t
print(f"ro'yxat: {t1 * 1000:.1f} ms, NumPy: {t2 * 1000:.1f} ms")
```

## Elementlar bo'yicha amallar

Arifmetik amal har bir elementga qo'llanadi, sikl yozilmaydi. Bu **vektorlashtirish** deyiladi:

```python run
import numpy as np

boy = np.array([1.87, 1.87, 1.82, 1.91, 1.90, 1.85])
vazn = np.array([81.65, 97.52, 95.25, 92.98, 86.18, 88.45])

bmi = vazn / boy ** 2
print(bmi.round(2))
print(np.sqrt(boy).round(3))      # universal funksiyalar (ufunc)
print([1, 2] * 2, np.array([1, 2]) * 2)
```

## Shart bo'yicha tanlash

Taqqoslash `bool` massiv beradi. Uni indeks qilib berilsa, faqat `True` ga mos elementlar qoladi:

```python run
import numpy as np

bmi = np.array([23.35, 27.89, 28.76, 25.49, 23.87, 25.84])
print(bmi > 25)
print(bmi[bmi > 25])
print(bmi[(bmi > 24) & (bmi < 27)])       # and emas, & va qavslar
print(np.where(bmi > 25, "yuqori", "me'yor"))
print((bmi > 25).sum(), (bmi > 25).mean())   # soni va ulushi
```

> `and`, `or` massiv bilan ishlamaydi va `ValueError` beradi. `&`, `|`, `~` ishlating va har bir shartni qavsga oling.

## Massiv yaratish

```python run
import numpy as np

print(np.zeros(3), np.ones((2, 2)).tolist(), np.full(3, 7))
print(np.arange(0, 1, 0.25))          # oxirgisi kirmaydi
print(np.linspace(0, 1, 5))           # oxirgisi kiradi, nuqtalar soni aniq
print(np.eye(3, dtype=int))

rng = np.random.default_rng(seed=42)  # takrorlanadigan tasodifiy sonlar
print(rng.integers(1, 7, size=8).shape, rng.normal(0, 1, 1000).mean().round(1))
```

## dtype

Element turi butun massiv uchun bitta. U xotira hajmi va aniqlikni belgilaydi. Python sonidan farqli o'laroq, NumPy butun soni **toshib ketadi**:

```python run
import numpy as np

print(np.array([1, 2, 3.5]).dtype)              # hammasi float bo'ldi
print(np.array([1.9, 2.1]).astype(int))         # kasr qismi tashlandi
a = np.array([250, 251], dtype=np.uint8)        # 0..255
print(a + np.array([10, 10], dtype=np.uint8))
print(np.zeros(1000, dtype=np.float32).nbytes, np.zeros(1000).nbytes)
```

## Ko'p o'lchamli massivlar

```python run
import numpy as np

m = np.arange(1, 13).reshape(3, 4)
print(m)
print(m[0, 2], m[1], m[:, 1])       # element, qator, ustun
print(m[:2, 1:3])
print(m.T.shape, m.reshape(2, -1).shape)   # -1: o'zi hisoblaydi
```

## O'qlar bo'yicha hisob

`axis` — natijada **yo'qoladigan** o'q. `axis=0` qatorlar bo'ylab yig'ib, har bir ustun natijasini, `axis=1` har bir qator natijasini beradi:

```python run
import numpy as np

ball = np.array([[80, 90, 70],
                 [60, 75, 95]])      # 2 talaba, 3 fan
print(ball.mean())
print("fan bo'yicha:   ", ball.mean(axis=0))
print("talaba bo'yicha:", ball.mean(axis=1).round(2))
print(ball.max(axis=1), ball.argmax(axis=1), ball.std().round(2))
```

## Broadcasting

O'lchamlari har xil massivlar ustida amal bajarilganda kichigi kattasiga "cho'ziladi". Qoida: o'lchamlar **oxiridan** solishtiriladi, har bir juftlik teng yoki biri `1` bo'lishi kerak:

```python run error
import numpy as np

narx = np.array([[100, 200, 300],
                 [110, 210, 310]])          # (2, 3)
print(narx * np.array([1.0, 0.9, 0.5]))     # (3,) -> har bir qatorga
print(narx + np.array([[5], [10]]))         # (2, 1) -> har bir ustunga
print((narx - narx.mean(axis=0)) / narx.std(axis=0))   # standartlashtirish
narx + np.array([1, 2])                     # (2,): mos emas
```

## Kesim — nusxa emas

Ro'yxatdan farqli o'laroq, massiv kesimi asl ma'lumotga **ko'rinish** (view) beradi. Uni o'zgartirsangiz, asli ham o'zgaradi. Shart bo'yicha tanlash esa nusxa qaytaradi:

```python run
import numpy as np

a = np.arange(6)
b = a[1:4]
b[0] = 99
print(a)

c = a[1:4].copy()
c[0] = -1
print(a, np.shares_memory(a, b), np.shares_memory(a, c))
```

## Chiziqli algebra

`*` elementlar bo'yicha, `@` matritsa ko'paytmasi:

```python run
import numpy as np

A = np.array([[2, 1], [1, 3]])
b = np.array([5, 10])
print(A * A)
print(A @ A)
print(np.linalg.solve(A, b))      # 2x + y = 5, x + 3y = 10
```

## Yetishmayotgan qiymatlar

`np.nan` "qiymat yo'q" degani. U bilan har qanday hisob `nan` beradi, o'ziga ham teng emas:

```python run
import numpy as np

a = np.array([3.0, np.nan, 5.0])
print(a.mean(), np.nanmean(a))
print(np.nan == np.nan, np.isnan(a))
```
--- task
`vazn_kg` ro'yxatini:

1. `np_vazn_kg` nomli NumPy massiviga aylantiring;
2. `2.2` ga ko'paytirib, `np_vazn_funt` massivini hosil qiling;
3. 180 funtdan og'irlarini `ogirlar` massiviga ajratib oling.
--- starter
import numpy as np

vazn_kg = [81.65, 97.52, 95.25, 92.98, 86.18, 78.45]

np_vazn_kg = None
np_vazn_funt = None
ogirlar = None

print(np_vazn_funt)
print(ogirlar)
--- checks
assert isinstance(np_vazn_kg, np.ndarray) and np_vazn_kg.tolist() == vazn_kg, "np_vazn_kg = np.array(vazn_kg) bo'lishi kerak."
assert isinstance(np_vazn_funt, np.ndarray) and np.allclose(np_vazn_funt, np.array(vazn_kg) * 2.2), "np_vazn_funt = np_vazn_kg * 2.2 bo'lishi kerak."
assert isinstance(ogirlar, np.ndarray) and np.allclose(ogirlar, np_vazn_funt[np_vazn_funt > 180]) and len(ogirlar) == 4, "ogirlar faqat 180 dan katta qiymatlar bo'lishi kerak."
--- solution
import numpy as np

vazn_kg = [81.65, 97.52, 95.25, 92.98, 86.18, 78.45]

np_vazn_kg = np.array(vazn_kg)
np_vazn_funt = np_vazn_kg * 2.2
ogirlar = np_vazn_funt[np_vazn_funt > 180]

print(np_vazn_funt)
print(ogirlar)
--- hints
- Massiv yaratish: np.array(royxat)
- Shart bilan tanlash: massiv[massiv > 180]
--- expected
[179.63  214.544 209.55  204.556 189.596 172.59 ]
[214.544 209.55  204.556 189.596]
--- task
Talabalar baholari matritsasi: qatorlar — talabalar, ustunlar — fanlar. `nan` — imtihon topshirilmagan. **Siklsiz** hisoblang:

- `fan_ortacha` — har fan o'rtachasi (`nan` siz);
- `toldirilgan` — `nan` lar o'z fani o'rtachasiga almashtirilgan yangi matritsa;
- `z` — `toldirilgan` ning ustunlar bo'yicha standartlashtirilgani: `(x - o'rtacha) / standart og'ish`;
- `eng_yaxshi` — `toldirilgan` da o'rtacha bahosi eng baland talaba **indeksi**.
--- starter
import numpy as np

baho = np.array([[80, 90, np.nan], [60, np.nan, 70], [100, 70, 90]], dtype=float)

fan_ortacha = np.zeros(3)
toldirilgan = baho
z = baho
eng_yaxshi = 0

print(fan_ortacha)
print(toldirilgan)
print(z.round(2))
print(eng_yaxshi)
--- checks
assert np.allclose(fan_ortacha, [80, 80, 80]), f"fan_ortacha [80, 80, 80] bo'lishi kerak: np.nanmean, axis=0. Hozir {fan_ortacha}"
assert np.allclose(toldirilgan, [[80, 90, 80], [60, 80, 70], [100, 70, 90]]), f"toldirilgan noto'g'ri:\n{toldirilgan}"
assert np.isnan(baho).sum() == 2, "Asl baho massivi o'zgarmasin."
assert np.allclose(z.mean(axis=0), 0) and np.allclose(z.std(axis=0), 1), "z ustunlarining o'rtachasi 0, standart og'ishi 1 bo'lsin."
assert eng_yaxshi == 2, f"eng_yaxshi 2 bo'lishi kerak, hozir {eng_yaxshi}."
assert "for " not in _src and "while " not in _src, "Siklsiz, vektor amallari bilan yozing."
--- solution
import numpy as np

baho = np.array([[80, 90, np.nan], [60, np.nan, 70], [100, 70, 90]], dtype=float)

fan_ortacha = np.nanmean(baho, axis=0)
toldirilgan = np.where(np.isnan(baho), fan_ortacha, baho)
z = (toldirilgan - toldirilgan.mean(axis=0)) / toldirilgan.std(axis=0)
eng_yaxshi = toldirilgan.mean(axis=1).argmax()

print(fan_ortacha)
print(toldirilgan)
print(z.round(2))
print(eng_yaxshi)
--- hints
- axis=0 ustunlar bo'yicha, axis=1 qatorlar bo'yicha hisoblaydi.
- np.where(shart, a, b): fan_ortacha broadcasting bilan qatorlarga yoyiladi.
--- expected
[80. 80. 80.]
[[ 80.  90.  80.]
 [ 60.  80.  70.]
 [100.  70.  90.]]
[[ 0.    1.22  0.  ]
 [-1.22  0.   -1.22]
 [ 1.22 -1.22  1.22]]
2
