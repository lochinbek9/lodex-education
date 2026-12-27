**Lambda** — bitta ifodadan iborat nomsiz funksiya. Nomi Alonzo Chyorchning lambda-hisobidan olingan. `def` alohida ko'rsatma bo'lsa, `lambda` **ifoda**: uni to'g'ridan-to'g'ri argument sifatida yozish mumkin.

```python run
def yigindi(a, b):
    return a + b

yigindi2 = lambda a, b: a + b

print(yigindi(1, 2), yigindi2(1, 2))
print(yigindi.__name__, yigindi2.__name__)
```

Tuzilishi: `lambda parametrlar: ifoda`. Ifoda natijasi o'zi qaytadi, `return` yozilmaydi. Parametrlar oddiy funksiyadagidek: standart qiymat, `*args`, `**kwargs` ham mumkin.

> PEP 8: lambdani nomga bog'lamang, buning uchun `def` bor. Yuqoridagi ikkinchi satr faqat taqqoslash uchun. `def` bilan yozilgan funksiyaning nomi traceback'da ham ko'rinadi.

## key funksiyasi

Lambdaning eng ko'p qo'llanadigan joyi — `sorted()`, `min()`, `max()` ga **nimaga qarab** solishtirishni aytish:

```python run
xodimlar = [
    {"ism": "Karimov", "bolim": "IT", "maosh": 5200},
    {"ism": "Aliyeva", "bolim": "HR", "maosh": 4100},
    {"ism": "Tosheva", "bolim": "IT", "maosh": 6100},
]
print(max(xodimlar, key=lambda x: x["maosh"])["ism"])

# bo'lim bo'yicha o'sish, bo'lim ichida maosh bo'yicha kamayish
for x in sorted(xodimlar, key=lambda x: (x["bolim"], -x["maosh"])):
    print(x["bolim"], x["ism"], x["maosh"])
```

Oddiy holatlar uchun `operator` modulida tayyor funksiyalar bor. Matnni kamayish tartibida saralash uchun `-` ishlamaydi, unda barqaror saralashdan foydalanib, ikki marta saralanadi:

```python run
from operator import itemgetter, attrgetter

juftlar = [("b", 2), ("a", 2), ("c", 1)]
print(sorted(juftlar, key=itemgetter(1)))

juftlar.sort(key=itemgetter(0), reverse=True)     # ikkilamchi belgi
juftlar.sort(key=itemgetter(1))                   # asosiy belgi
print(juftlar)
```

## Amallar jadvali

`if/elif` zanjiri o'rniga funksiyalar lug'ati:

```python run
amallar = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: a / b if b else float("nan"),
}

def hisobla(ifoda):
    a, belgi, b = ifoda.split()
    return amallar[belgi](float(a), float(b))

print(hisobla("6 * 7"), hisobla("9 / 2"), hisobla("1 / 0"))
```

## Kechiktirilgan hisob

Lambda qiymatni emas, uni **hisoblash usulini** uzatadi. Qimmat amal faqat kerak bo'lganda bajariladi:

```python run
def ol(kesh, kalit, hisoblash):
    if kalit not in kesh:
        kesh[kalit] = hisoblash()
    return kesh[kalit]

kesh = {}
print(ol(kesh, "x", lambda: print("  hisoblanmoqda") or 42))
print(ol(kesh, "x", lambda: print("  hisoblanmoqda") or 42))
```

## Sikldagi tuzoq

Lambda tashqi o'zgaruvchining qiymatini emas, **o'zini** eslab qoladi va uni chaqirilgan paytda o'qiydi:

```python run
f = [lambda x: x * i for i in (1, 2, 3)]
print([g(10) for g in f])

f = [lambda x, i=i: x * i for i in (1, 2, 3)]     # qiymat shu paytda saqlanadi
print([g(10) for g in f])
```

Sababi [Yopilmalar](/python/closure) mavzusida batafsil ko'riladi.

## Cheklovlar

- Faqat bitta **ifoda**: `=`, `for`, `while`, `try`, `return` yozib bo'lmaydi.
- Docstring va tur izohlari yo'q.
- Tayyor funksiya bo'lsa, o'rama ortiqcha: `map(lambda x: str(x), a)` emas, `map(str, a)`.

Lambda bir qarashda tushunilmasa, uni nomli funksiyaga aylantiring.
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
--- task
Xodimlarni **bitta** `sorted` chaqiruvi va `lambda` kaliti bilan saralang: bo'lim alifbo bo'yicha, ichida maosh **kamayish**, teng bo'lsa ism alifbo bo'yicha. Natija — `tartib` (ismlar ro'yxati).

`eng_tajribali` — har bo'limda staji eng katta xodim: `{bo'lim: ism}`. `max` va `lambda` ishlating.
--- starter
xodimlar = [
    ("Vali", "IT", 900, 2), ("Ali", "IT", 900, 5), ("Guli", "HR", 500, 7),
    ("Nodir", "IT", 1200, 3), ("Aziza", "HR", 700, 1),
]                                     # ism, bo'lim, maosh, staj

tartib = [x[0] for x in xodimlar]
eng_tajribali = {}

print(tartib)
print(eng_tajribali)
--- checks
assert tartib == ["Aziza", "Guli", "Nodir", "Ali", "Vali"], f"Tartib: Aziza, Guli, Nodir, Ali, Vali bo'lishi kerak. Hozir: {tartib}"
assert eng_tajribali == {"HR": "Guli", "IT": "Ali"}, f"eng_tajribali: {eng_tajribali}"
assert _src.count("lambda") >= 2 and "max(" in _src, "sorted va max ga lambda kalit bering."
--- solution
xodimlar = [
    ("Vali", "IT", 900, 2), ("Ali", "IT", 900, 5), ("Guli", "HR", 500, 7),
    ("Nodir", "IT", 1200, 3), ("Aziza", "HR", 700, 1),
]                                     # ism, bo'lim, maosh, staj

tartib = [x[0] for x in sorted(xodimlar, key=lambda x: (x[1], -x[2], x[0]))]
eng_tajribali = {
    b: max((x for x in xodimlar if x[1] == b), key=lambda x: x[3])[0]
    for b in {x[1] for x in xodimlar}
}

print(tartib)
print(sorted(eng_tajribali.items()))
--- hints
- Kalit tuple bo'lishi mumkin: (bo'lim, -maosh, ism).
--- expected
['Aziza', 'Guli', 'Nodir', 'Ali', 'Vali']
[('HR', 'Guli'), ('IT', 'Ali')]
