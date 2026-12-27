## numpy
Bu kod nima chiqaradi?
```python
import numpy as np
a = np.array([1, 2, 3])
print(a * 2, [1, 2, 3] * 2)
```
+ `[2 4 6] [1, 2, 3, 1, 2, 3]`
- `[2 4 6] [2, 4, 6]`
- `[1 2 3 1 2 3] [1, 2, 3, 1, 2, 3]`
- `[1 2 3 1 2 3] [2, 4, 6]`
> Massivda amal har elementga qo'llanadi, ro'yxatda `*` takrorlashni bildiradi.

## numpy
Bu kod nima chiqaradi?
```python
import numpy as np
a = np.array([1, 2, 3, 4])
b = a[:2]
b[0] = 99
print(a)
```
+ `[99  2  3  4]`
- `[1 2 3 4]`
- `[99  2]`
- `[99 99  3  4]`
> NumPy kesimi nusxa emas, o'sha xotiraga ko'rinish. Mustaqil massiv uchun `a[:2].copy()` yoziladi.

## numpy
Bu kod nima chiqaradi?
```python
import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.sum(axis=0))
```
+ `[5 7 9]`
- `[ 6 15]`
- `21`
- `[4 10 18]`
> `axis=0` satrlar bo'ylab yig'adi va ustunlar natijasini beradi. `axis=1` bo'lsa `[ 6 15]` chiqardi.

## numpy
Shakli `(3, 4)` massivga qaysi shakldagi massivni broadcasting bilan qo'shib bo'lmaydi?
+ `(3,)`
- `(4,)`
- `(3, 1)`
- `(1, 4)`
> Shakllar o'ngdan taqqoslanadi: o'lchamlar teng yoki biri 1 bo'lishi kerak. 4 bilan 3 mos kelmaydi.

## pandas
Bu kod nima chiqaradi?
```python
import pandas as pd
df = pd.DataFrame({"x": [10, 20, 30]}, index=[2, 0, 1])
print(df.loc[0, "x"], df.iloc[0]["x"])
```
+ `20 10`
- `10 10`
- `10 20`
- `20 20`
> `loc` indeks belgisi bo'yicha (0 belgili satr), `iloc` esa o'rni bo'yicha (birinchi satr) oladi.

## pandas
Bu kod nima chiqaradi?
```python
import pandas as pd
df = pd.DataFrame({"shahar": ["T", "S", "T"], "summa": [100, 50, 200]})
print(df.groupby("shahar")["summa"].sum().to_dict())
```
+ `{'S': 50, 'T': 300}`
- `{'T': 300, 'S': 50}`
- `{'T': 150, 'S': 50}`
- `{'S': 1, 'T': 2}`
> `groupby` qiymatlarni guruhlab yig'adi va natijani kalit bo'yicha saralaydi.

## pandas
Ikki shart bo'yicha filtrlashning to'g'ri yozuvi qaysi?
+ `df[(df.yosh > 18) & (df.shahar == "T")]`
- `df[df.yosh > 18 and df.shahar == "T"]`
- `df[df.yosh > 18 & df.shahar == "T"]`
- `df[(df.yosh > 18) and (df.shahar == "T")]`
> `and` butun ustun uchun ishlamaydi, `&` kerak. U taqqoslashdan kuchli bo'lgani uchun har shart qavsga olinadi.

## pandas
`a.merge(b, on="id", how="left")` natijasida satrlar soni `a` dan ko'p chiqdi. Eng ehtimoliy sabab nima?
+ `b` da bir xil `id` bir necha marta uchraydi
- `b` da ba'zi `id` lar yetishmaydi
- `a` da bo'sh qiymatlar bor
- Ustunlar tartibi har xil
> Har mos juftlik alohida satr beradi. `validate="many_to_one"` bunday takrorni darhol xato qilib ko'rsatadi.
