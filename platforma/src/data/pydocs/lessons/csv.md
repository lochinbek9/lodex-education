## CSV nima

**CSV** (*comma-separated values*) — jadvalni oddiy matnda saqlash formati, ma'lumotlar bazalari va elektron jadvallar orasidagi eng keng tarqalgan almashinuv usuli. Har bir satr — yozuv, maydonlar ajratgich bilan bo'linadi. Ajratgich odatda vergul, lekin nuqtali vergul va tabulyatsiya ham uchraydi:

```
ism,sinf,ball
Ali,6,78
Laylo,7,95
```

## Nega split(",") yetmaydi

Maydonning ichida vergul, qo'shtirnoq yoki yangi satr bo'lishi mumkin. Unda maydon qo'shtirnoqqa olinadi, ichidagi qo'shtirnoq esa ikkilantiriladi. `csv` moduli bu qoidalarni biladi:

```python run
import csv, io

satr = '"Toshkent, Chilonzor","5 ""A"" uy",150\n'
print(satr.strip().split(","))
print(next(csv.reader(io.StringIO(satr))))
```

## Modul tarkibi

| Nom | Vazifasi |
| --- | --- |
| `csv.reader` `csv.writer` | qatorlarni ro'yxat ko'rinishida o'qish, yozish |
| `csv.DictReader` `csv.DictWriter` | qatorlarni lug'at ko'rinishida o'qish, yozish |
| `csv.Sniffer` | ajratgichni aniqlash |
| `csv.register_dialect` `csv.get_dialect` | sozlamalar to'plamiga nom berish, uni olish |
| `csv.list_dialects` `csv.unregister_dialect` | dialektlar ro'yxati, o'chirish |
| `csv.field_size_limit` | maydonning eng katta hajmi |
| `csv.QUOTE_MINIMAL` | faqat kerak maydonni qo'shtirnoqqa olish (standart) |
| `csv.QUOTE_ALL` | hammasini |
| `csv.QUOTE_NONNUMERIC` | son bo'lmaganlarini |
| `csv.QUOTE_NONE` | hech birini |

## Yozish

`writerow()` bitta qatorni, `writerows()` qatorlar ro'yxatini yozadi:

```python run
import csv

ustunlar = ["ism", "manzil", "ball"]
qatorlar = [
    ["Ali", "Toshkent, Chilonzor", 78],
    ["Laylo", 'Buxoro, "Navro\'z" ko\'chasi', 95],
]

with open("talabalar.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(ustunlar)
    w.writerows(qatorlar)

with open("talabalar.csv", encoding="utf-8") as f:
    print(f.read())
```

Kerakli qo'shtirnoqlar o'zi qo'yildi.

> Faylni doim `newline=""` bilan oching. `csv` moduli satr oxirini o'zi boshqaradi, aks holda Windows'da qatorlar orasida bo'sh satr paydo bo'ladi.

## O'qish

`csv.reader` iterator qaytaradi, ya'ni katta fayl ham xotiraga to'liq yuklanmaydi. `next()` sarlavhani alohida oladi va iteratorni keyingi qatorga suradi:

```python run
import csv

with open("b.csv", "w", newline="", encoding="utf-8") as f:
    f.write("ism,sinf,ball\nAli,6,78\nLaylo,7,95\n")

with open("b.csv", newline="", encoding="utf-8") as f:
    r = csv.reader(f)
    sarlavha = next(r)
    print(sarlavha)
    for qator in r:
        print(r.line_num, qator)
```

CSV'da tur haqida ma'lumot yo'q: **hamma qiymat matn** bo'lib keladi. `"78" > "100"` rost chiqadi, shuning uchun sonlarni aylantirish shart.

## DictReader

Har bir qatorni ustun nomlari bilan lug'at qilib beradi. Ustun raqamini eslash kerak emas, ustunlar tartibi o'zgarsa ham kod buzilmaydi. Kalitlar `fieldnames` parametridan, u berilmasa birinchi qatordan olinadi:

```python run
import csv, io

matn = "familiya,ism\nKarimov,Ali\nTosheva,Laylo\n"
for q in csv.DictReader(io.StringIO(matn)):
    print(q["ism"], q["familiya"])

sarlavhasiz = io.StringIO("1,Ali\n2,Laylo\n")
print(list(csv.DictReader(sarlavhasiz, fieldnames=["id", "ism"])))
```

`io.StringIO` matnni fayl kabi ko'rsatadi. Bu sinov va tarmoqdan kelgan ma'lumot uchun qulay.

## DictWriter

`fieldnames` ustunlar tartibini belgilaydi. Lug'atda yetishmagan kalit o'rniga `restval` yoziladi, ortiqcha kalit esa standart holatda xato beradi (`extrasaction="ignore"` uni o'tkazib yuboradi):

```python run
import csv, sys

yozuvlar = [
    {"ism": "Rob", "familiya": "Scott", "yosh": 31},
    {"ism": "Tom"},
]
w = csv.DictWriter(sys.stdout, fieldnames=["ism", "familiya"],
                   restval="-", extrasaction="ignore", lineterminator="\n")
w.writeheader()
w.writerows(yozuvlar)
```

## Bir fayldan boshqasiga

Eng ko'p uchraydigan amaliy vazifa — o'qish, saralash va yangi faylga yozish. Ikkala fayl bitta `with` da ochiladi, qatorlar birma-bir o'tadi:

```python run
import csv

with open("manba.csv", "w", newline="", encoding="utf-8") as f:
    f.write("mijoz,summa\nAli,900\nLaylo,2500\nJasur,xato\nNodira,1800\n")

xato_qatorlar = []
with open("manba.csv", newline="", encoding="utf-8") as kir, \
     open("katta.csv", "w", newline="", encoding="utf-8") as chiq:
    r = csv.DictReader(kir)
    w = csv.DictWriter(chiq, fieldnames=[*r.fieldnames, "qqs"])
    w.writeheader()
    for q in r:
        try:
            summa = int(q["summa"])
        except ValueError:
            xato_qatorlar.append(r.line_num)
            continue
        if summa > 1000:
            w.writerow({**q, "qqs": summa * 12 // 100})

print(open("katta.csv", encoding="utf-8").read())
print("Xato qatorlar:", xato_qatorlar)
```

Buzilgan qator butun ishni to'xtatmasin, lekin **jimgina yo'qolmasin** ham: raqamini qayd eting.

## Ajratgich va dialekt

O'zbek va rus tilidagi Excel ko'pincha nuqtali vergul ishlatadi, chunki vergul kasr belgisi. Bir necha sozlama birga takrorlansa, ularga dialekt nomi beriladi:

```python run
import csv, io

csv.register_dialect("excel_uz", delimiter=";", quoting=csv.QUOTE_MINIMAL)
matn = "nom;narx\nmotor;12,5\n"
for q in csv.DictReader(io.StringIO(matn), dialect="excel_uz"):
    print(q["nom"], float(q["narx"].replace(",", ".")))

print(csv.Sniffer().sniff("a;b;c\n1;2;3\n").delimiter)
print("excel_uz" in csv.list_dialects())
```

## Kodirovka

Fayl boshida g'alati `\ufeff` belgisi chiqsa, u Excel qo'shgan **BOM**: `encoding="utf-8-sig"` bilan oching. Excel o'zbekcha matnni to'g'ri ko'rsatishi uchun yozishda ham shu kodirovka ishlatiladi. Eski fayllar esa `cp1251` da bo'lishi mumkin.

```python run
import csv, io

xom = "ism,ball\nAli,78\n".encode("utf-8-sig")
print(next(csv.reader(io.StringIO(xom.decode("utf-8")))))
print(next(csv.reader(io.StringIO(xom.decode("utf-8-sig")))))
```

Guruhlash, birlashtirish va statistika kerak bo'lsa, [Pandas](/python/pandas) ga o'ting. Oddiy o'qish va yozish uchun standart `csv` yetarli.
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
--- task
Ikki CSV ni birlashtiring (SQL'dagi `LEFT JOIN` kabi). `hisobot(xodimlar_csv, ish_csv)` CSV **matn** qaytarsin, ustunlari `ism,soat,maosh`:

- soat — `ish_csv` dagi soatlar yig'indisi, bo'lmasa `0`;
- maosh = soat × stavka (butun son);
- maosh kamayish, teng bo'lsa ism bo'yicha tartiblangan;
- soati butun son bo'lmagan qatorlar o'tkazib yuboriladi. Satr oxiri `\n`.

Ismlarda vergul bo'lishi mumkin.
--- starter
import csv, io

def hisobot(xodimlar_csv, ish_csv):
    return "ism,soat,maosh\n"

xodimlar = 'id,ism,stavka\n1,"Karimov, Ali",50\n2,Laylo,80\n3,Bobur,60\n'
ish = "xodim_id,soat\n1,8\n2,5\n1,4\n2,xato\n9,3\n"
print(hisobot(xodimlar, ish))
--- checks
_x = 'id,ism,stavka\n1,"Karimov, Ali",50\n2,Laylo,80\n3,Bobur,60\n'
_i = "xodim_id,soat\n1,8\n2,5\n1,4\n2,xato\n9,3\n"
_j = 'ism,soat,maosh\n"Karimov, Ali",12,600\nLaylo,5,400\nBobur,0,0\n'
_r = hisobot(_x, _i)
assert "\r" not in _r, "Satr oxiri \\n bo'lsin: lineterminator='\\n'."
assert _r == _j, f"Kutilgan:\n{_j}\nHozir:\n{_r}"
assert hisobot("id,ism,stavka\n1,B,5\n2,A,5\n", "xodim_id,soat\n") == "ism,soat,maosh\nA,0,0\nB,0,0\n", "Teng maoshda ism alifbosi."
--- solution
import csv, io
from collections import Counter

def hisobot(xodimlar_csv, ish_csv):
    soat = Counter()
    for q in csv.DictReader(io.StringIO(ish_csv)):
        try:
            soat[q["xodim_id"]] += int(q["soat"])
        except ValueError:
            continue
    qatorlar = [
        (x["ism"], soat[x["id"]], soat[x["id"]] * int(x["stavka"]))
        for x in csv.DictReader(io.StringIO(xodimlar_csv))
    ]
    qatorlar.sort(key=lambda q: (-q[2], q[0]))
    chiq = io.StringIO()
    w = csv.writer(chiq, lineterminator="\n")
    w.writerow(["ism", "soat", "maosh"])
    w.writerows(qatorlar)
    return chiq.getvalue()

xodimlar = 'id,ism,stavka\n1,"Karimov, Ali",50\n2,Laylo,80\n3,Bobur,60\n'
ish = "xodim_id,soat\n1,8\n2,5\n1,4\n2,xato\n9,3\n"
print(hisobot(xodimlar, ish))
--- hints
- Avval ish_csv dan {xodim_id: soat} yig'ing, keyin xodimlar bo'yicha yuring.
- io.StringIO() ga csv.writer bilan yozib, getvalue() oling.
--- expected
ism,soat,maosh
"Karimov, Ali",12,600
Laylo,5,400
Bobur,0,0
