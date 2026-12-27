**CSV** (*comma-separated values*) — jadvalni oddiy matnda saqlash usuli: har bir satr — bitta qator, qiymatlar vergul bilan ajratiladi. Excel, Google Sheets va deyarli barcha dasturlar uni tushunadi.

```
ism,sinf,ball
Ali,6,78
Laylo,7,95
```

## Nega split(",") yetmaydi?

Qiymatning o'zida vergul bo'lishi mumkin, unda u qo'shtirnoqqa olinadi. `csv` moduli buni to'g'ri tushunadi:

```python run
import csv, io

satr = '"Toshkent, Chilonzor",150\n'
print(satr.strip().split(","))              # noto'g'ri: 3 bo'lak
print(next(csv.reader(io.StringIO(satr))))  # to'g'ri: 2 qiymat
```

## Yozish

```python run
import csv

qatorlar = [["Ali", 6, 78], ["Laylo", 7, 95]]
with open("ballar.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["ism", "sinf", "ball"])     # bitta qator
    w.writerows(qatorlar)                   # hammasi

with open("ballar.csv", encoding="utf-8") as f:
    print(f.read())
```

> CSV faylni ochganda `newline=""` ni yozing. Aks holda Windows'da qatorlar orasida bo'sh satrlar paydo bo'ladi.

## O'qish

`csv.reader` har bir qatorni ro'yxat qilib beradi. `next()` sarlavhani o'tkazib yuboradi:

```python run
import csv

with open("ballar.csv", "w", newline="", encoding="utf-8") as f:
    f.write("ism,sinf,ball\nAli,6,78\nLaylo,7,95\n")

with open("ballar.csv", newline="", encoding="utf-8") as f:
    r = csv.reader(f)
    sarlavha = next(r)
    print(sarlavha)
    for qator in r:
        print(qator)
```

CSV'dan kelgan **hamma qiymat matn**. Hisoblash uchun `int()` yoki `float()` kerak.

## DictReader va DictWriter

Ustun raqamini eslab yurish o'rniga nomi bilan murojaat qilish qulayroq:

```python run
import csv

with open("ballar.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["ism", "ball"])
    w.writeheader()
    w.writerow({"ism": "Jasur", "ball": 88})
    w.writerow({"ism": "Nodira", "ball": 91})

with open("ballar.csv", newline="", encoding="utf-8") as f:
    jami = 0
    for q in csv.DictReader(f):
        print(q["ism"], q["ball"])
        jami += int(q["ball"])
print("jami:", jami)
```

## Boshqa ajratgich

Ba'zi Excel sozlamalari vergul o'rniga nuqtali vergul ishlatadi:

```python run
import csv, io

fayl = io.StringIO("ism;narx\nmotor;120\n")
for q in csv.DictReader(fayl, delimiter=";"):
    print(q)
```

Katta jadvallarni tahlil qilish uchun [Pandas](/python/pandas) qulayroq.
--- task
`matn` — CSV jadval. Uni `csv.DictReader` bilan o'qib:

- `otganlar` ro'yxatiga balli **80 va undan yuqori** bo'lgan o'quvchilar ismini yig'ing;
- `ortacha` o'zgaruvchisiga barcha ballar o'rtachasini yozing.
--- starter
import csv, io

matn = """ism,sinf,ball
Ali,6,78
Laylo,7,95
Jasur,6,88
Nodira,7,91
"""

otganlar = []
ortacha = 0

for qator in csv.DictReader(io.StringIO(matn)):
    pass

print(otganlar)
print(ortacha)
--- checks
assert otganlar == ["Laylo", "Jasur", "Nodira"], f"Hozirgi natija: {otganlar}. Ballni int() ga aylantirib solishtiring."
assert ortacha == 88, f"O'rtacha 88.0 bo'lishi kerak, hozir {ortacha}."
--- solution
import csv, io

matn = """ism,sinf,ball
Ali,6,78
Laylo,7,95
Jasur,6,88
Nodira,7,91
"""

otganlar = []
ballar = []

for qator in csv.DictReader(io.StringIO(matn)):
    ball = int(qator["ball"])
    ballar.append(ball)
    if ball >= 80:
        otganlar.append(qator["ism"])

ortacha = sum(ballar) / len(ballar)

print(otganlar)
print(ortacha)
--- hints
- qator["ball"] — matn, uni int() ga aylantiring.
- Ballarni alohida ro'yxatga yig'sangiz, o'rtachani oxirida hisoblaysiz.
--- expected
['Laylo', 'Jasur', 'Nodira']
88.0
