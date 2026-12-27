Python to'liq **obyektga yo'naltirilgan** til: son, matn, funksiya, hatto turning o'zi ham — obyekt. O'zgaruvchini oldindan e'lon qilish yoki turini ko'rsatish shart emas, u birinchi marta qiymat berilganda paydo bo'ladi.

```python run
shahar = "Toshkent"
aholi = 3_000_000
print(shahar, aholi)
print(type(shahar), type(aholi))
```

## O'zgaruvchi — quti emas, yorliq

Ko'p darsliklar o'zgaruvchini qiymat solingan qutiga o'xshatadi. Python uchun bu noto'g'ri tasavvur. Bu yerda o'zgaruvchi — obyektga bog'langan **nom** (yorliq). `=` obyektdan nusxa olmaydi, balki nomni unga bog'laydi. Bir obyektning bir nechta nomi bo'lishi mumkin:

```python run
a = [1, 2]
b = a            # yangi ro'yxat yaratilmadi, ikkinchi nom berildi
b.append(3)
print(a)
print(a is b)    # ikkala nom bitta obyektga qaraydi
```

Qiymat berilganda esa nom boshqa obyektga **qayta bog'lanadi**, eski obyekt o'zgarmaydi:

```python run
a = 10
b = a
a = a + 1        # yangi obyekt yaratildi, a endi unga qaraydi
print(a, b)
```

Farq obyektning **o'zgaruvchanligida**: ro'yxat, lug'at va to'plam o'zgaruvchan (mutable), son, matn va tuple o'zgarmas (immutable). Bu tushuncha keyingi mavzularning deyarli hammasida kerak bo'ladi.

## Dinamik, lekin qat'iy tiplash

Tur nomga emas, **obyektga** tegishli. Shuning uchun bitta nom turli turdagi obyektlarga bog'lanishi mumkin — bu **dinamik** tiplash. Shu bilan birga Python **qat'iy**: turlarni o'zicha aylantirmaydi, mos kelmasa xato beradi:

```python run error
qiymat = 5
qiymat = "besh"          # mumkin, lekin kodni chalkashtiradi
print(qiymat)
print("Jami: " + 5)      # mumkin emas: matn va son
```

## Sonlar

| Tur | Misol | Xususiyati |
| --- | --- | --- |
| `int` | `7`, `-3`, `1_000_000` | Hajmi cheklanmagan, toshib ketmaydi |
| `float` | `7.0`, `1.5e-3` | IEEE 754 ikkilik kasri, taxminan 15–17 muhim raqam |
| `complex` | `2 + 3j` | Kompleks son |

```python run
print(2 ** 100)            # butun son istalgancha katta bo'lishi mumkin
print(7.0, float(7))
print(0b1010, 0xFF)        # ikkilik va o'n oltilik yozuv
print((2 + 3j) * 1j)
```

`float` o'nli kasrlarni **taqribiy** saqlaydi, chunki `0.1` ikkilik sanoqda cheksiz kasr. Shuning uchun kasr sonlarni `==` bilan solishtirmang:

```python run
import math
from decimal import Decimal

print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.1") + Decimal("0.2"))   # pul hisobi uchun
```

> Pul bilan ishlaganda `float` ishlatmang. `Decimal` yoki eng kichik birlikdagi butun son (tiyin) to'g'ri natija beradi.

## Matnlar

Matn (`str`) — Unicode belgilari ketma-ketligi. U bittalik yoki qo'shtirnoqda yoziladi, ikkalasi teng kuchli. Matnning o'zida `'` belgisi bo'lsa, qo'shtirnoq qulay:

```python run
a = 'salom'
b = "o'qituvchi"
c = """Bir necha
satrli matn"""
print(a, b)
print(c)
print("bir" + " " + "ikki")
```

## bool va None

Mantiqiy tur `bool` ikki qiymatga ega: `True` va `False`. U `int` ning quyi turi, shuning uchun `True` hisobda `1` ga teng: rost javoblarni sanashda bu qulay. `None` esa "qiymat yo'q" degan yagona obyekt:

```python run
javoblar = [True, False, True, True]
print(sum(javoblar))
print(isinstance(True, int))

natija = None
print(natija is None)        # None bilan doim is ishlatiladi
```

## Turlarni aylantirish

| Yozuv | Natija | Izoh |
| --- | --- | --- |
| `int("25")` | `25` | matndan songa |
| `int(2.9)` | `2` | yaxlitlamaydi, kasr qismini tashlaydi |
| `int("ff", 16)` | `255` | sanoq tizimi ko'rsatiladi |
| `float("2.5")` | `2.5` | vergul emas, nuqta |
| `str(25)` | `"25"` | istalgan obyektdan matnga |
| `bool("False")` | `True` | bo'sh bo'lmagan matn doim rost |

```python run
print(int(2.9), round(2.9), round(2.5), round(3.5))
print(bool(0), bool(""), bool("False"))
```

`round(2.5)` natijasi `2` ekaniga e'tibor bering: Python yarimni eng yaqin **juft** songa yaxlitlaydi (bank yaxlitlashi). Bu katta hisoblarda xatolikning bir tomonga yig'ilishini kamaytiradi.

## Bir vaqtda bir nechta qiymat

O'ng tomon to'liq hisoblangach, qiymatlar chapdagi nomlarga taqsimlanadi. Shuning uchun almashtirish uchun oraliq o'zgaruvchi kerak emas:

```python run
x, y = 3, 4
x, y = y, x
print(x, y)

birinchi, *orta, oxirgi = [10, 20, 30, 40, 50]
print(birinchi, orta, oxirgi)
```

## Nomlash qoidalari

- Nom harf yoki `_` bilan boshlanadi, davomida raqam ham bo'lishi mumkin. Katta va kichik harf farqlanadi.
- `if`, `class`, `for` kabi kalit so'zlar nom bo'la olmaydi.
- PEP 8: o'zgaruvchi va funksiya — `oylik_maosh`, klass — `OylikHisobot`, konstanta — `MAKS_URINISH`.
- `list`, `str`, `sum`, `id` kabi ichki nomlarni band qilmang. Quyidagi xato ko'p uchraydi:

```python run error
sum = 10 + 20        # ichki sum() funksiyasi to'sib qo'yildi
print(sum)
print(sum([1, 2, 3]))
```

## Tur izohlari

Zamonaviy kodda turlar **izoh** sifatida yoziladi. Interpretator ularni tekshirmaydi, lekin muharrir va `mypy` kabi vositalar xatoni oldindan topadi:

```python run
yosh: int = 28
ism: str = "Laylo"
print(f"{ism}, {yosh}")
```
--- task
Uchta o'zgaruvchi yarating:

- `matn` — `"salom"` matni;
- `kasr` — `10.0` kasr soni;
- `butun` — `20` butun soni.
--- starter
# Qiymatlarni o'zgartiring
matn = None
kasr = None
butun = None

# Tekshirish uchun: bu qismga tegmang
if matn == "salom":
    print(f"Matn: {matn}")
if isinstance(kasr, float) and kasr == 10.0:
    print(f"Kasr son: {kasr}")
if isinstance(butun, int) and butun == 20:
    print(f"Butun son: {butun}")
--- checks
assert matn == "salom", "matn «salom» bo'lishi kerak (kichik harflar bilan)."
assert isinstance(kasr, float), "kasr float turida bo'lishi kerak: 10 emas, 10.0."
assert kasr == 10.0, "kasr 10.0 ga teng bo'lishi kerak."
assert type(butun) is int and butun == 20, "butun 20 butun soni bo'lishi kerak."
--- solution
matn = "salom"
kasr = 10.0
butun = 20

if matn == "salom":
    print(f"Matn: {matn}")
if isinstance(kasr, float) and kasr == 10.0:
    print(f"Kasr son: {kasr}")
if isinstance(butun, int) and butun == 20:
    print(f"Butun son: {butun}")
--- hints
- Matn qo'shtirnoq ichida, sonlar qo'shtirnoqsiz yoziladi.
- 10 — butun son, 10.0 — kasr son.
--- expected
Matn: salom
Kasr son: 10.0
Butun son: 20
--- task
Kassa hisobi. Narxlar **tiyinda**, butun sonlarda saqlanadi: kasr sonlarda yaxlitlash xatosi to'planadi. `matnli_narx` matnidan hisoblang:

- `tiyin` — narx tiyinda (`int`): `"1249.90"` → `124990`. Kasr songa (`float`) aylantirmasdan;
- `jami` — `soni` ta mahsulot narxi tiyinda;
- `som, qoldiq` — `jami` so'm va tiyinga ajratilgan holda.
--- starter
matnli_narx = "1249.90"
soni = 3

tiyin = 0
jami = 0
som, qoldiq = 0, 0

print(tiyin, jami, som, qoldiq)
--- checks
assert type(tiyin) is int and tiyin == 124990, f"tiyin 124990 (int) bo'lishi kerak, hozir {tiyin!r}."
assert "float" not in _src and "124990" not in _src, "float ishlatmang va natijani qo'lda yozmang."
assert jami == 374970, f"jami 374970 bo'lishi kerak, hozir {jami!r}."
assert (som, qoldiq) == (3749, 70), f"3749 so'm 70 tiyin bo'lishi kerak, hozir {som!r} va {qoldiq!r}."
--- solution
matnli_narx = "1249.90"
soni = 3

tiyin = int(matnli_narx.replace(".", ""))
jami = tiyin * soni
som, qoldiq = jami // 100, jami % 100

print(tiyin, jami, som, qoldiq)
--- hints
- Matndan nuqtani olib tashlab, int() ga bering.
- // va % bo'linma va qoldiqni beradi.
--- expected
124990 374970 3749 70
