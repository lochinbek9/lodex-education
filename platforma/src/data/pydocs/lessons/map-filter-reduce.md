Bu uch funksiya **funksional uslub** asosi: siz siklni emas, har bir element bilan **nima qilishni** yozasiz.

## map

`map(funksiya, ketma_ketlik)` funksiyani har bir elementga qo'llaydi:

```python run
ismlar = ["ali", "laylo", "jasur"]

katta = []                       # odatdagi yo'l
for ism in ismlar:
    katta.append(ism.title())
print(katta)

print(list(map(str.title, ismlar)))     # map bilan
```

`map` ro'yxat emas, **dangasa** obyekt qaytaradi: qiymatlar so'ralganda hisoblanadi. Hammasini ko'rish uchun `list()` ga o'raladi.

Bir nechta ketma-ketlik berilsa, funksiya har biridan bittadan element oladi:

```python run
narxlar = [120, 80, 45]
soni = [2, 5, 10]
print(list(map(lambda n, s: n * s, narxlar, soni)))
print(list(map(round, [3.14159, 2.71828, 1.41421], [1, 2, 3])))
```

Uzunliklar har xil bo'lsa, `map` eng qisqasi tugaganda to'xtaydi.

## filter

`filter(shart, ketma_ketlik)` faqat shart `True` qaytargan elementlarni qoldiradi:

```python run
ballar = [66, 90, 68, 59, 76, 60, 88, 74, 81, 65]
print(list(filter(lambda b: b > 75, ballar)))

sozlar = ["kiyik", "robot", "non", "qovoq"]
print(list(filter(lambda s: s == s[::-1], sozlar)))    # palindromlar
```

Farqni eslab qoling: `map` elementlarni **o'zgartiradi**, soni o'zgarmaydi. `filter` esa **tanlaydi**, elementlar o'zgarmaydi.

## reduce

`reduce` ketma-ketlikni **bitta qiymatga** yig'adi. U `functools` modulida turadi:

```python run
from functools import reduce

sonlar = [3, 4, 6, 9]

def qosh(yigilgan, keyingi):
    print(f"{yigilgan} + {keyingi}")
    return yigilgan + keyingi

print(reduce(qosh, sonlar))
print(reduce(qosh, sonlar, 100))     # boshlang'ich qiymat bilan
```

Birinchi argument — shu paytgacha yig'ilgan natija, ikkinchisi — navbatdagi element.

> Yig'indi, eng katta yoki eng kichik uchun `reduce` shart emas: `sum()`, `max()`, `min()`, `math.prod()` tayyor turibdi.

## Qaysi birini tanlash kerak?

`map` va `filter` o'rniga ko'pincha list comprehension tushunarliroq:

```python run
ballar = [66, 90, 68, 88]
print(list(map(lambda b: b + 5, filter(lambda b: b > 67, ballar))))
print([b + 5 for b in ballar if b > 67])
```

Tayyor funksiya bor bo'lsa (`map(int, qismlar)`), `map` qisqa va qulay.
--- task
Uch satrni to'ldiring:

1. `map` bilan har bir sonning kvadratini hisoblab, 3 xonagacha yaxlitlang;
2. `filter` bilan 7 harfdan oshmaydigan ismlarni qoldiring;
3. `reduce` bilan barcha sonlar ko'paytmasini toping.
--- starter
from functools import reduce

kasrlar = [4.35, 6.09, 3.25, 9.77, 2.16, 8.88, 4.59]
ismlar = ["olmali", "ingichka", "Bobur", "Abdurahmon", "Laylo"]
sonlar = [4, 6, 9, 23, 5]

kvadratlar = list(map(lambda x: x, kasrlar))
qisqa = list(filter(lambda ism: ism, ismlar))
kopaytma = reduce(lambda a, b: a, sonlar)

print(kvadratlar)
print(qisqa)
print(kopaytma)
--- checks
assert kvadratlar == [round(x ** 2, 3) for x in kasrlar], "Har bir son uchun round(x ** 2, 3) kerak."
assert qisqa == ["olmali", "Bobur", "Laylo"], "Uzunligi 7 dan oshmaydigan ismlar qolsin: len(ism) <= 7"
assert kopaytma == 24840, f"Ko'paytma 24840 bo'lishi kerak, hozir {kopaytma}."
assert all(f in _src for f in ("map(", "filter(", "reduce(")), "map, filter va reduce ishlating."
--- solution
from functools import reduce

kasrlar = [4.35, 6.09, 3.25, 9.77, 2.16, 8.88, 4.59]
ismlar = ["olmali", "ingichka", "Bobur", "Abdurahmon", "Laylo"]
sonlar = [4, 6, 9, 23, 5]

kvadratlar = list(map(lambda x: round(x ** 2, 3), kasrlar))
qisqa = list(filter(lambda ism: len(ism) <= 7, ismlar))
kopaytma = reduce(lambda a, b: a * b, sonlar)

print(kvadratlar)
print(qisqa)
print(kopaytma)
--- hints
- Yaxlitlash: round(x ** 2, 3)
- reduce uchun lambda ikki argument oladi: lambda a, b: a * b
--- expected
[18.922, 37.088, 10.562, 95.453, 4.666, 78.854, 21.068]
['olmali', 'Bobur', 'Laylo']
24840
