**O'zgaruvchi** — qiymatga berilgan nom. Python'da uni oldindan e'lon qilish yoki turini yozish shart emas: `=` bilan qiymat berilgan paytda paydo bo'ladi.

```python run
yosh = 14
ism = "Laylo"
print(ism, yosh)

yosh = yosh + 1     # eski qiymat o'rniga yangisi yoziladi
print(yosh)
```

Python to'liq obyektga yo'naltirilgan til: son ham, matn ham — obyekt, har birining **turi** bor. Turni `type()` ko'rsatadi.

## Sonlar

Ikki asosiy son turi bor: butun son (`int`) va kasr son (`float`). Kasr son vergul emas, **nuqta** bilan yoziladi:

```python run
butun = 7
kasr = 7.0
aylantirilgan = float(7)
print(butun, kasr, aylantirilgan)
print(type(butun), type(kasr))
print(1_000_000)          # _ katta sonni o'qishni osonlashtiradi
```

## Matnlar

Matn (`str`) bittalik yoki qo'shtirnoq ichida yoziladi. O'zbekcha matnda `'` belgisi ko'p uchraydi, shuning uchun qo'shtirnoq qulayroq:

```python run
a = 'salom'
b = "o'quvchi"
c = """Bir necha
satrli matn"""
print(a, b)
print(c)
```

## Mantiqiy qiymat va "hech narsa"

`bool` turida ikkita qiymat bor: `True` (rost) va `False` (yolg'on). `None` esa "qiymat yo'q" degani:

```python run
tayyor = True
natija = None
print(tayyor, type(tayyor))
print(natija is None)
```

## Bir vaqtda bir nechta qiymat

```python run
x, y = 3, 4
print(x, y)
x, y = y, x      # qiymatlarni almashtirish
print(x, y)
```

## Turlarni aralashtirish

Son bilan sonni, matn bilan matnni qo'shish mumkin. Son bilan matnni qo'shib bo'lmaydi:

```python run error
bir = 1
ikki = 2
salom = "salom"
print(bir + ikki)
print(bir + ikki + salom)
```

Kerakli turga o'zingiz aylantirasiz:

| Yozuv | Natija |
| --- | --- |
| `int("25")` | `25` |
| `float("2.5")` | `2.5` |
| `str(25)` | `"25"` |
| `int(2.9)` | `2` (yaxlitlamaydi, kasr qismini tashlaydi) |

## Nom qoidalari

- Harf, raqam va `_` ishlatiladi, lekin nom raqamdan boshlanmaydi.
- `Yosh` va `yosh` — ikki xil nom.
- So'zlar `_` bilan ulanadi: `maksimal_tezlik`.
- `if`, `for`, `class` kabi kalit so'zlarni nom qilib bo'lmaydi.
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
