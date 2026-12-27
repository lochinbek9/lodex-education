**Lambda** — nomsiz, bitta ifodadan iborat kichik funksiya. U `def` yozish ortiqcha bo'lgan joyda ishlatiladi.

```python run
def yigindi(a, b):
    return a + b

yigindi2 = lambda a, b: a + b     # xuddi shu ish

print(yigindi(2, 3), yigindi2(2, 3))
```

Tuzilishi: `lambda argumentlar: ifoda`. `return` yozilmaydi, ifoda natijasi o'zi qaytadi.

> Lambdaga nom berish faqat misol uchun ko'rsatildi. Funksiyaga nom kerak bo'lsa, `def` yozing.

## Asosiy ish joyi: key=

`sorted()`, `max()`, `min()` funksiyalari **nimaga qarab** solishtirishni `key` orqali so'raydi:

```python run
oquvchilar = [("Ali", 78), ("Laylo", 95), ("Jasur", 88)]

print(sorted(oquvchilar, key=lambda o: o[1]))                 # ball bo'yicha
print(sorted(oquvchilar, key=lambda o: o[1], reverse=True))   # kamayish tartibida
print(max(oquvchilar, key=lambda o: o[1]))
```

Bir nechta belgi bo'yicha saralash uchun tuple qaytaring. Quyida avval sinf, keyin ball (kattasi oldinda):

```python run
oquvchilar = [
    {"ism": "Ali", "sinf": 7, "ball": 78},
    {"ism": "Laylo", "sinf": 6, "ball": 95},
    {"ism": "Jasur", "sinf": 6, "ball": 99},
]
for o in sorted(oquvchilar, key=lambda o: (o["sinf"], -o["ball"])):
    print(o["sinf"], o["ism"], o["ball"])
```

## Amallar lug'ati

```python run
amallar = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
}
print(amallar["*"](6, 7))
```

## Chegarasi

Lambda ichida sikl, `=` bilan qiymat berish yoki bir nechta satr yozib bo'lmaydi. Shart kerak bo'lsa, `a if shart else b` ishlatiladi.
--- task
`sonlar` dagi har bir son toq yoki yo'qligini **lambda** bilan tekshiring: toq bo'lsa `True`, juft bo'lsa `False`. Har bir natijani alohida satrda chiqaring.
--- starter
sonlar = [2, 4, 7, 3, 14, 19]

for son in sonlar:
    # lambda yozing va natijasini chiqaring
    print(son)
--- checks
assert "lambda" in _src, "lambda ishlating."
assert _out.split() == ["False", "False", "True", "True", "False", "True"], "Har bir son uchun toq bo'lsa True, juft bo'lsa False chiqishi kerak."
--- solution
sonlar = [2, 4, 7, 3, 14, 19]

toqmi = lambda n: n % 2 == 1
for son in sonlar:
    print(toqmi(son))
--- hints
- Toq sonni 2 ga bo'lganda qoldiq 1 bo'ladi.
- lambda n: n % 2 == 1
--- expected
False
False
True
True
False
True
