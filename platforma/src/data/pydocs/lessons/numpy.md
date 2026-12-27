**NumPy** — sonli massivlar kutubxonasi. Ilmiy hisob, sun'iy intellekt va tasvirlar bilan ishlaydigan ko'p dasturlar shuning ustiga qurilgan. Oddiy ro'yxatdan ikki farqi bor: ancha tez ishlaydi va amalni **birdaniga hamma elementga** qo'llaydi.

> Birinchi ishga tushirishda NumPy brauzerga yuklanadi, bu biroz vaqt oladi. Kompyuteringizda esa `pip install numpy` bilan o'rnatiladi.

```python run
import numpy as np

boy = np.array([1.52, 1.60, 1.71])
vazn = np.array([42.0, 55.5, 63.2])
print(type(boy))
print(boy.shape, boy.dtype)
```

## Elementlar bo'yicha amallar

Oddiy ro'yxatlarni bo'lib yoki ko'paytirib bo'lmaydi. Massivda esa amal har bir juftlikka alohida qo'llanadi, sikl kerak emas:

```python run
import numpy as np

boy = np.array([1.52, 1.60, 1.71])
vazn = np.array([42.0, 55.5, 63.2])
bmi = vazn / boy ** 2       # uchala odam uchun birdan
print(bmi.round(1))
print(boy * 100)            # santimetrga o'tkazish
```

## Shart bilan tanlash

Massivni son bilan taqqoslasangiz, `True`/`False` massivi chiqadi. Uni `[ ]` ichiga yozib, kerakli elementlarni ajratasiz:

```python run
import numpy as np

ball = np.array([55, 91, 78, 86])
print(ball > 80)
print(ball[ball > 80])
print(ball[0], ball[-1], ball[1:3])
```

## Tayyor massivlar

```python run
import numpy as np

print(np.zeros(4))
print(np.ones((2, 3)))
print(np.arange(0, 10, 2))      # range kabi
print(np.linspace(0, 1, 5))     # teng bo'lingan 5 ta nuqta
```

## Ikki o'lchamli massiv

Jadval yoki rasm — qator va ustunlardan iborat massiv. `[qator, ustun]` bilan murojaat qilinadi:

```python run
import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.shape)          # 2 qator, 3 ustun
print(m[0, 2])          # 0-qator, 2-ustun
print(m[:, 1])          # butun 1-ustun
print(m.reshape(3, 2))
```

## Statistika

```python run
import numpy as np

ball = np.array([[80, 90], [70, 60]])
print(ball.mean(), ball.max(), ball.sum())
print(ball.mean(axis=0))    # har bir ustun o'rtachasi
print(ball.mean(axis=1))    # har bir qator o'rtachasi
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
