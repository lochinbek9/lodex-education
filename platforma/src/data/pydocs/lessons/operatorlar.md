**Operator** — qiymatlar ustida amal bajaradigan belgi. Python'da operatorning ma'nosi obyekt turiga bog'liq: `+` sonlarni qo'shadi, matn va ro'yxatlarni ulaydi. Bu darsda arifmetik, taqqoslash, bit darajasidagi operatorlar va ularning tartibini ko'ramiz.

## Arifmetik operatorlar

| Belgi | Ma'nosi | Misol | Natija |
| --- | --- | --- | --- |
| `+` `-` `*` | qo'shish, ayirish, ko'paytirish | `3 * 4` | `12` |
| `/` | bo'lish, natija doim `float` | `8 / 2` | `4.0` |
| `//` | pastga yaxlitlab bo'lish | `17 // 5` | `3` |
| `%` | qoldiq | `17 % 5` | `2` |
| `**` | daraja | `2 ** 10` | `1024` |

```python run
print(1 + 2 * 3 / 4.0)
print((1 + 2) * 3)
print(17 // 5, 17 % 5, divmod(17, 5))
print(9 ** 0.5)              # ildiz
```

## Manfiy sonlarda // va %

`//` kasr qismini tashlamaydi, balki **kichik tomonga** yaxlitlaydi. Qoldiq esa bo'luvchi ishorasini oladi. Ikkalasi doim `a == (a // b) * b + a % b` tengligini saqlaydi. C yoki Java'dan kelganlar shu yerda adashadi:

```python run
print(-7 // 2, int(-7 / 2))
print(-7 % 3)
a, b = -7, 3
print(a == (a // b) * b + a % b)
```

Qoldiqning musbat chiqishi davriy hisoblarda qulay. Masalan, soat 2 dan 5 soat oldin:

```python run
print((2 - 5) % 24)
daqiqa = 1385
print(f"{daqiqa // 60 % 24:02d}:{daqiqa % 60:02d}")
```

## Bajarilish tartibi

Yuqoridagisi oldin bajariladi:

| Daraja | Operatorlar |
| --- | --- |
| 1 | `**` |
| 2 | `+x` `-x` `~x` |
| 3 | `*` `/` `//` `%` |
| 4 | `+` `-` |
| 5 | `<<` `>>`, keyin `&`, `^`, `\|` |
| 6 | `==` `!=` `<` `>` `in` `is` |
| 7 | `not`, keyin `and`, keyin `or` |

Ikki nozik joy: daraja unar minusdan **oldin** bajariladi va o'ngdan chapga guruhlanadi:

```python run
print(-3 ** 2, (-3) ** 2)
print(2 ** 3 ** 2, (2 ** 3) ** 2)
```

Tartibni eslab o'tirgandan ko'ra qavs qo'ygan ma'qul: o'quvchiga ham oson.

## Matn va ro'yxatlar bilan

```python run
print("Python" + " " + "3")
print("-" * 30)
print([1, 3, 5] + [2, 4, 6])
print([0] * 4)
```

Ko'p matnni siklda `+` bilan ulash samarasiz, chunki har safar yangi matn yaratiladi. Buning o'rniga `"".join(qismlar)` ishlatiladi.

## Birlashtirilgan qiymat berish

`x += 1` ko'pincha `x = x + 1` bilan bir xil. Lekin **o'zgaruvchan** obyektda `+=` uning o'zini o'zgartiradi, `+` esa yangisini yaratadi:

```python run
a = [1, 2]
b = a
a += [3]          # shu ro'yxatning o'zi kengaydi
print(b)

a = [1, 2]
b = a
a = a + [3]       # yangi ro'yxat, b eskisida qoldi
print(b)
```

> Python'da `++` va `--` yo'q. `++x` xato bermaydi, lekin hech narsa ham qilmaydi: bu ikkita unar plyus.

## Bit darajasidagi operatorlar

Bayroqlar, ruxsatlar va tarmoq niqoblarida ishlatiladi:

```python run
OQISH, YOZISH, BAJARISH = 0b100, 0b010, 0b001

ruxsat = OQISH | YOZISH           # bayroqlarni qo'shish
print(bin(ruxsat))
print(bool(ruxsat & YOZISH))      # bayroq bormi?
print(bool(ruxsat & BAJARISH))
print(1 << 10, 1024 >> 3)         # 2 ning darajasiga ko'paytirish, bo'lish
```

## := operatori

Morj operatori (Python 3.8) ifoda ichida qiymat beradi va o'sha qiymatni qaytaradi. U bir narsani ikki marta hisoblamaslik uchun kerak:

```python run
matn = "Buyurtma raqami 48213"
if (n := len(matn)) > 10:
    print(f"Matn uzun: {n} belgi")
```

## Operator ortida nima bor

`a + b` yozuvi aslida `a.__add__(b)` metodini chaqiradi. Shuning uchun o'z klassingiz uchun ham operator ma'nosini belgilash mumkin. Buni [Klasslar](/python/klasslar) mavzusida ko'ramiz.

```python run
print((5).__add__(3))
print("a".__mul__(3))
```
--- task
`x` va `y` — ikki xil obyekt. Faqat operatorlardan foydalanib:

- `x_royxat` — `x` 10 marta takrorlangan ro'yxat;
- `y_royxat` — `y` 10 marta takrorlangan ro'yxat;
- `katta_royxat` — ikkala ro'yxatning birlashmasi (avval `x`, keyin `y`).
--- starter
x = object()
y = object()

# Shu uch satrni o'zgartiring
x_royxat = [x]
y_royxat = [y]
katta_royxat = []

# Tekshirish uchun: bu qismga tegmang
print("x_royxat:", len(x_royxat))
print("y_royxat:", len(y_royxat))
print("katta_royxat:", len(katta_royxat))
if x_royxat.count(x) == 10 and y_royxat.count(y) == 10 and len(katta_royxat) == 20:
    print("Ajoyib!")
--- checks
assert x_royxat == [x] * 10, "x_royxat ichida x roppa-rosa 10 marta bo'lishi kerak."
assert y_royxat == [y] * 10, "y_royxat ichida y roppa-rosa 10 marta bo'lishi kerak."
assert katta_royxat == [x] * 10 + [y] * 10, "katta_royxat = x_royxat + y_royxat bo'lishi kerak."
--- solution
x = object()
y = object()

x_royxat = [x] * 10
y_royxat = [y] * 10
katta_royxat = x_royxat + y_royxat

print("x_royxat:", len(x_royxat))
print("y_royxat:", len(y_royxat))
print("katta_royxat:", len(katta_royxat))
if x_royxat.count(x) == 10 and y_royxat.count(y) == 10 and len(katta_royxat) == 20:
    print("Ajoyib!")
--- hints
- Ro'yxatni * bilan takrorlash mumkin: [0] * 4
- Ro'yxatlarni + bilan ulash mumkin.
--- expected
x_royxat: 10
y_royxat: 10
katta_royxat: 20
Ajoyib!
--- task
Fayl ruxsatlari bitta sonning bitlarida saqlanadi: `OQISH = 4`, `YOZISH = 2`, `BAJARISH = 1`. **Bit operatorlari** bilan hisoblang:

- `yangi` — `ruxsat` ga `YOZISH` qo'shilgan;
- `cheklangan` — `yangi` dan `OQISH` olib tashlangan;
- `bajara_oladi` — `ruxsat` da `BAJARISH` bormi (`bool`);
- `juft_daraja` — `n` ikkining darajasimi (`bool`): siklsiz, bitta ifoda bilan.
--- starter
OQISH, YOZISH, BAJARISH = 4, 2, 1
ruxsat = 5
n = 64

yangi = ruxsat
cheklangan = ruxsat
bajara_oladi = None
juft_daraja = None

print(yangi, cheklangan, bajara_oladi, juft_daraja)
--- checks
assert yangi == 7, f"5 | 2 = 7, hozir {yangi}."
assert cheklangan == 3, f"7 dan 4 biti olinsa 3 qoladi, hozir {cheklangan}."
assert bajara_oladi is True, "bajara_oladi True (bool) bo'lishi kerak."
assert juft_daraja is True, "64 ikkining darajasi."
assert "|" in _src and "&" in _src, "Bit operatorlaridan foydalaning: |, &, ~."
import re as _re
_m = _re.search(r"^juft_daraja\s*=\s*(.+)$", _src, _re.M)
assert _m and [bool(eval(_m[1], {"n": _x})) for _x in (1, 2, 3, 6, 0, 1024)] == [True, True, False, False, False, True], "juft_daraja ifodasi 1, 2, 1024 uchun rost, 0, 3, 6 uchun yolg'on bo'lsin."
--- solution
OQISH, YOZISH, BAJARISH = 4, 2, 1
ruxsat = 5
n = 64

yangi = ruxsat | YOZISH
cheklangan = yangi & ~OQISH
bajara_oladi = ruxsat & BAJARISH != 0
juft_daraja = n > 0 and n & (n - 1) == 0

print(yangi, cheklangan, bajara_oladi, juft_daraja)
--- hints
- Qo'shish: a | bit. Olib tashlash: a & ~bit. Tekshirish: a & bit != 0.
- Ikkining darajasida bitta bit yoniq: n & (n - 1) uni o'chiradi. Nolni unutmang.
--- expected
7 3 True True
