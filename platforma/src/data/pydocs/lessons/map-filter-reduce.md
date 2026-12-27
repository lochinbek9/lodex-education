`map`, `filter` va `reduce` — funksional dasturlashning asosiy amallari. Ular sikl va shartlarni qo'lda yozish o'rniga ketma-ketlik bilan **nima qilishni** ifodalaydi. `map` va `filter` ichki funksiyalar, `reduce` esa `functools` modulida turadi.

## map

`map(funksiya, *ketma_ketliklar)` funksiyani har bir elementga qo'llaydi. Nomlarni bosh harfga o'tkazishni avval odatdagi sikl bilan ko'raylik:

```python run
nomlar = ["alfred", "tabitha", "william", "arla"]

katta = []
for nom in nomlar:
    katta.append(nom.upper())
print(katta)
```

`map` bilan:

```python run
nomlar = ["alfred", "tabitha", "william", "arla"]
print(list(map(str.upper, nomlar)))
```

`str.upper` qavssiz yozildi: biz funksiyani **chaqirmayapmiz**, uni `map` ga beryapmiz. Chaqirishni `map` har bir element uchun o'zi bajaradi.

### Natija dangasa

Python 3 da `map` ro'yxat emas, **iterator** qaytaradi. Qiymat faqat so'ralganda hisoblanadi va iterator bir marta o'qiladi:

```python run
def kvadrat(x):
    print("  hisoblandi:", x)
    return x * x

m = map(kvadrat, [1, 2, 3])
print(type(m).__name__, "- hali hisob yo'q")
print(next(m))
print(list(m))
print(list(m))          # bo'shab qoldi
```

### Bir nechta ketma-ketlik

Funksiya nechta argument olsa, shuncha ketma-ketlik beriladi. `round(son, xona)` ikki argument oladi. Birinchi yuzani 1 xonagacha, ikkinchisini 2 xonagacha va hokazo yaxlitlaymiz:

```python run
yuzalar = [3.56773, 5.57668, 4.00914, 56.24241, 9.01344, 32.00013]
print(list(map(round, yuzalar, range(1, 7))))
```

Birinchi qadamda `round(3.56773, 1)`, ikkinchisida `round(5.57668, 2)` chaqiriladi va hokazo.

Uzunliklar har xil bo'lsa, xato chiqmaydi: `map` eng qisqa ketma-ketlik tugashi bilan to'xtaydi. Bu ma'lumot jimgina yo'qolishiga olib kelishi mumkin:

```python run
yuzalar = [3.56773, 5.57668, 4.00914, 56.24241, 9.01344, 32.00013]
print(list(map(round, yuzalar, range(1, 3))))
```

### O'z zip() funksiyamiz

`zip()` bir nechta ketma-ketlikdan juftliklar yasaydi. Uni `map` va lambda bilan qayta yozish mumkin:

```python run
harflar = ["a", "b", "c", "d", "e"]
sonlar = [1, 2, 3, 4, 5]

print(list(zip(harflar, sonlar)))
print(list(map(lambda x, y: (x, y), harflar, sonlar)))
```

## filter

`filter(shart, ketma_ketlik)` har bir elementni shart funksiyasiga beradi va faqat **rost** natija berganlarini qoldiradi. `map` dan farqlari:

- faqat bitta ketma-ketlik oladi;
- elementlarni o'zgartirmaydi, tanlaydi;
- natija `bool` bo'lishi shart emas, [rostlik qiymati](/python/shartlar) tekshiriladi.

```python run
ballar = [66, 90, 68, 59, 76, 60, 88, 74, 81, 65]

def alochi(ball):
    return ball > 75

print(list(filter(alochi, ballar)))
```

Palindrom — ikki tomondan bir xil o'qiladigan so'z. Ularni topish uchun lambda yetarli:

```python run
sozlar = ("demigod", "rewire", "madam", "freer", "anutforajaroftuna", "kiosk")
print(list(filter(lambda s: s == s[::-1], sozlar)))
```

Funksiya o'rniga `None` berilsa, elementning o'zi tekshiriladi. Bu bo'sh qiymatlarni tozalaydi, lekin `0` ni ham olib tashlaydi:

```python run
print(list(filter(None, ["a", "", None, "b", 0, 5])))
```

## reduce

`reduce(funksiya, ketma_ketlik[, boshlangich])` ketma-ketlikni **bitta qiymatga** yig'adi. Funksiya ikki argument oladi: shu paytgacha yig'ilgan natija va navbatdagi element. O'z `sum()` funksiyamiz:

```python run
from functools import reduce

sonlar = [3, 4, 6, 9, 34, 12]

def qosh(yigilgan, element):
    print(f"  qosh({yigilgan}, {element})")
    return yigilgan + element

print(reduce(qosh, sonlar))
```

Birinchi qadamda 3 va 4 olinadi, natija 7 keyingi qadamning birinchi argumenti bo'ladi va shu tariqa oxirigacha.

Boshlang'ich qiymat berilsa, hisob undan boshlanadi. U bo'sh ketma-ketlikda ham natija bo'ladi, usiz esa xato chiqadi:

```python run
from functools import reduce

print(reduce(lambda a, b: a + b, [3, 4, 6, 9, 34, 12], 10))
print(reduce(lambda a, b: a + b, [], 0))
try:
    reduce(lambda a, b: a + b, [])
except TypeError as xato:
    print(xato)
```

Yig'ilayotgan qiymat elementlar bilan bir turda bo'lishi shart emas:

```python run
from functools import reduce

yol = ["mijoz", "manzil", "shahar"]
javob = {"mijoz": {"manzil": {"shahar": "Buxoro"}}}
print(reduce(lambda d, kalit: d[kalit], yol, javob))      # ichma-ich lug'atdan olish

qoshma = reduce(lambda f, g: lambda x: g(f(x)), [str.strip, str.title, len])
print(qoshma("  salom dunyo "))                           # funksiyalar kompozitsiyasi
```

Oraliq natijalar ham kerak bo'lsa, `itertools.accumulate` bor:

```python run
from itertools import accumulate
print(list(accumulate([100, -30, 50, -20])))
```

## Uchalasi birga

Vazifa: 1000 dan katta buyurtmalarning QQS bilan umumiy summasi:

```python run
from functools import reduce

buyurtmalar = [("A1", 500), ("A2", 1500), ("A3", 2500)]
katta = filter(lambda b: b[1] > 1000, buyurtmalar)
qqs_bilan = map(lambda b: b[1] * 112 // 100, katta)
print(reduce(lambda a, b: a + b, qqs_bilan, 0))

print(sum(s * 112 // 100 for _, s in buyurtmalar if s > 1000))    # shuning o'zi
```

## Python'da qaysi uslub afzal

Ko'p hollarda [ro'yxat ifodasi](/python/list-comprehension) yoki tayyor funksiya o'qishga osonroq:

| Vazifa | Tavsiya |
| --- | --- |
| tayyor funksiyani qo'llash | `map(int, qismlar)` |
| ifoda yoki shart bilan | `[x * 2 for x in a if x > 0]` |
| yig'indi, ko'paytma | `sum()`, `math.prod()` |
| eng katta, eng kichik | `max()`, `min()` |
| bor-yo'qlik | `any()`, `all()` |

Gvido van Rossum `reduce` ni Python 3 da aynan shu sabab ichki funksiyalardan `functools` ga ko'chirgan: murakkab `reduce` dan ko'ra oddiy sikl tushunarliroq. Baribir bu uch tushunchani bilish shart: Spark, SQL, JavaScript va ma'lumotlar quvurlari xuddi shu g'oyaga qurilgan.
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
--- task
Uchalasini `reduce` yordamida o'zingiz yozing. Ichida `map`, `filter`, sikl va comprehension ishlatilmasin:

- `mening_map(f, a)` va `mening_filter(shart, a)` — ro'yxat qaytaradi;
- `guruhla(kalit, a)` — `{kalit(x): [x, ...]}` lug'ati, tartib saqlanadi.
--- starter
from functools import reduce

def mening_map(f, a):
    return a

def mening_filter(shart, a):
    return a

def guruhla(kalit, a):
    return {}

print(mening_map(lambda x: x * x, [1, 2, 3]))
print(mening_filter(lambda x: x % 2, [1, 2, 3]))
print(guruhla(len, ["bir", "ikki", "uch", "besh"]))
--- checks
import ast as _a
_d = list(_a.walk(_a.parse(_src)))
assert not any(isinstance(x, (_a.For, _a.While, _a.ListComp, _a.DictComp, _a.SetComp, _a.GeneratorExp)) for x in _d) and not any(isinstance(x, _a.Name) and x.id in ("map", "filter") for x in _d), "Faqat reduce: map, filter, sikl va comprehension ishlatmang."
assert mening_map(str, (1, 2)) == ["1", "2"] and mening_map(str, []) == [], "mening_map(str, (1, 2)) = ['1', '2']"
assert mening_filter(lambda x: x > 1, [1, 2, 0, 3]) == [2, 3] and mening_filter(bool, []) == [], "mening_filter noto'g'ri ishlayapti."
assert guruhla(len, ["bir", "ikki", "uch", "besh"]) == {3: ["bir", "uch"], 4: ["ikki", "besh"]}, f"guruhla: {guruhla(len, ['bir', 'ikki', 'uch', 'besh'])}"
assert guruhla(len, []) == {} and guruhla(len, ["a"]) == {1: ["a"]}, "Chaqiruvlar bir-biriga ta'sir qilmasin."
_x = [1, 2]; mening_map(str, _x)
assert _x == [1, 2], "Kirish o'zgarmasin."
--- solution
from functools import reduce

def mening_map(f, a):
    return reduce(lambda n, x: n + [f(x)], a, [])

def mening_filter(shart, a):
    return reduce(lambda n, x: n + [x] if shart(x) else n, a, [])

def guruhla(kalit, a):
    return reduce(lambda d, x: {**d, kalit(x): d.get(kalit(x), []) + [x]}, a, {})

print(mening_map(lambda x: x * x, [1, 2, 3]))
print(mening_filter(lambda x: x % 2, [1, 2, 3]))
print(guruhla(len, ["bir", "ikki", "uch", "besh"]))
--- hints
- Boshlang'ich qiymat: bo'sh ro'yxat yoki bo'sh lug'at.
- Har qadamda yangi qiymat qaytaring: n + [f(x)]
--- expected
[1, 4, 9]
[1, 3]
{3: ['bir', 'uch'], 4: ['ikki', 'besh']}
