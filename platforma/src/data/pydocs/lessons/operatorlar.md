**Operator** — qiymatlar ustida amal bajaradigan belgi. Python'da ular nafaqat sonlar, balki matn va ro'yxatlar bilan ham ishlaydi.

## Arifmetik operatorlar

```python run
print(1 + 2 * 3 / 4.0)   # ko'paytirish va bo'lish oldin bajariladi
print((1 + 2) * 3)       # qavs tartibni o'zgartiradi
print(7 / 2)             # oddiy bo'lish, natija doim float
print(7 // 2)            # butun bo'lish
print(7 % 2)             # qoldiq
print(7 ** 2)            # daraja: 7 kvadrat
```

| Belgi | Ma'nosi | `17` va `5` uchun |
| --- | --- | --- |
| `/` | bo'lish | `3.4` |
| `//` | butun bo'lish | `3` |
| `%` | qoldiq | `2` |
| `**` | daraja | `1419857` |

Qoldiq juft va toq sonni aniqlashda qulay: `n % 2 == 0` bo'lsa, `n` juft.

## Matnlar bilan

`+` matnlarni ulaydi, `*` takrorlaydi:

```python run
print("salom" + " " + "dunyo")
print("ha" * 5)
print("-" * 20)
```

## Ro'yxatlar bilan

```python run
juft = [2, 4, 6]
toq = [1, 3, 5]
print(toq + juft)
print([0] * 4)
```

## Qisqa yozuv

O'zgaruvchining o'ziga qo'shish juda ko'p uchraydi, shuning uchun qisqa shakli bor:

```python run
ball = 10
ball += 5      # ball = ball + 5
ball *= 2
ball -= 1
print(ball)
```

> Python'da `++` va `--` yo'q: `ball += 1` deb yoziladi.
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
