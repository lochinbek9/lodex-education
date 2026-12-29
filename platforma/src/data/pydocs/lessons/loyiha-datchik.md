Haqiqiy ma'lumot toza kelmaydi: satr buzilgan, qiymat aql bovar qilmaydi, o'lchov tebranadi. Bu loyihada kichik **ma'lumot quvuri** yozasiz: o'qish, tekshirish, guruhlash, silliqlash, hisobot. Log tahlili, to'lovlar hisoboti va ilmiy o'lchovlar ham shu sxemada quriladi.

```text
09:00:01;masofa;42.5
09:00:02;masofa;xato
09:00:02;harorat;24.1
```

## Bosqichlarni ajratish

Hamma ishni bitta siklda qilish oson boshlanadi, lekin uni sinab ham, o'zgartirib ham bo'lmaydi. Har bosqich — alohida funksiya:

| Bosqich | Kirish | Chiqish |
| --- | --- | --- |
| `oqi` | matn satrlari | `Olchov` obyektlari (generator) |
| `guruhla` | `Olchov` lar | `{datchik: [qiymatlar]}` |
| `silliqla` | sonlar ro'yxati | sonlar ro'yxati |

Birinchi bosqich generator bo'lgani uchun fayl necha gigabayt bo'lsa ham, xotirada bir vaqtda bitta satr turadi:

```python run
def oqi(satrlar):
    for satr in satrlar:
        print("  o'qildi:", satr)
        yield satr.split(";")

quvur = (qism[1] for qism in oqi(["09:00;masofa;42", "09:01;harorat;24"]))
print("quvur tayyor, hali hech narsa o'qilmadi")
for nom in quvur:
    print(nom)
```

## Buzilgan satr bilan nima qilish kerak

Uch yo'l bor: to'xtash, tashlab ketish, belgilab qoldirish. Datchikda bitta satr yo'qolsa zarar yo'q, to'lovda esa jimgina tashlab ketish mumkin emas. Qaror qanday bo'lmasin, uni **aniq** qiling va nechta satr tashlanganini ko'rsating:

```python run
yaxshi, yomon = [], []
for satr in ["09:00:01;masofa;42.5", "buzilgan satr", "09:00:02;masofa;xato"]:
    try:
        vaqt, datchik, qiymat = satr.split(";")
        yaxshi.append((datchik, float(qiymat)))
    except ValueError as e:
        yomon.append((satr, str(e)))

print(yaxshi)
for x in yomon:
    print(x)
```

Ikki xil buzilish (bo'laklar soni va songa aylanmaslik) bitta `ValueError` ga tushadi. `except Exception` yozilsa, koddagi imlo xatosi ham «buzilgan satr» bo'lib ko'rinardi.

## Silliqlash

**Harakatlanuvchi o'rtacha** har nuqtani o'zi va undan oldingi `n - 1` ta o'lchovning o'rtachasi bilan almashtiradi:

```text
o'lchov (n=3):  10   20   30   100
natija:         10   15   20   50
```

Boshida o'lchov yetmasa, borlarining o'rtachasi olinadi. Kamchiligi ham shu misolda ko'rinadi: bitta noto'g'ri `100` keyingi uch natijani buzadi.

## Mediana ishonchliroq

Chetga chiqqan qiymatni topish uchun o'rtacha yaramaydi, uni o'sha qiymatning o'zi tortib ketadi. **Mediana** esa deyarli qimirlamaydi:

```python run
from statistics import mean, median

olchov = [20, 21, 20, 22, 21, 500]
print(round(mean(olchov), 1), median(olchov))

m = median(olchov)
ogish = [abs(x - m) for x in olchov]
print(ogish, median(ogish))
```

`median(ogish)` **MAD** deyiladi: «odatdagi» o'lchov medianadan qancha uzoqda turishini bildiradi. Undan bir necha barobar uzoqdagi qiymat shubhali.

## Kengaytirish

- faylni `argparse` orqali olish va natijani CSV'ga yozish;
- vaqt bo'yicha bo'shliqlarni topish: datchik qachon jim qolgan;
- `pandas` bilan xuddi shu hisobot, natijalar va tezlikni solishtirish.
--- task
Uchtasini yozing: `oqi(satrlar)` — to'g'ri satrlardan `Olchov` beruvchi generator; `guruhla(olchovlar)` — `{datchik: [qiymatlar]}`; `silliqla(qiymatlar, n=3)` — harakatlanuvchi o'rtacha ro'yxati.
--- starter
from dataclasses import dataclass


@dataclass
class Olchov:
    vaqt: str
    datchik: str
    qiymat: float


log = """09:00:01;masofa;42.5
09:00:02;masofa;xato
09:00:02;harorat;24.1
buzilgan satr
09:00:03;masofa;40.5"""


def oqi(satrlar):
    pass


def guruhla(olchovlar):
    pass


def silliqla(qiymatlar, n=3):
    pass
--- checks
import types as _t
_g = oqi(log.splitlines())
assert isinstance(_g, _t.GeneratorType), "oqi generator bo'lishi kerak (yield)."
_o = list(_g)
assert len(_o) == 3, f"3 ta to'g'ri satr bor, sizda {len(_o)}."
assert _o[0] == Olchov("09:00:01", "masofa", 42.5), f"Birinchi o'lchov noto'g'ri: {_o[0]}"
assert dict(guruhla(_o)) == {"masofa": [42.5, 40.5], "harorat": [24.1]}, "guruhla natijasi noto'g'ri."
assert dict(guruhla([])) == {}, "Bo'sh kirishda bo'sh lug'at."
assert silliqla([10, 20, 30, 100]) == [10, 15, 20, 50], f"silliqla noto'g'ri: {silliqla([10, 20, 30, 100])}"
assert silliqla([4, 8], n=1) == [4, 8], "n=1 da qiymatlar o'zgarmaydi."
assert silliqla([]) == [], "Bo'sh ro'yxatda bo'sh ro'yxat."
--- solution
from dataclasses import dataclass


@dataclass
class Olchov:
    vaqt: str
    datchik: str
    qiymat: float


log = """09:00:01;masofa;42.5
09:00:02;masofa;xato
09:00:02;harorat;24.1
buzilgan satr
09:00:03;masofa;40.5"""


def oqi(satrlar):
    for satr in satrlar:
        try:
            vaqt, datchik, qiymat = satr.split(";")
            olchov = Olchov(vaqt, datchik, float(qiymat))
        except ValueError:
            continue
        yield olchov


def guruhla(olchovlar):
    natija = {}
    for o in olchovlar:
        natija.setdefault(o.datchik, []).append(o.qiymat)
    return natija


def silliqla(qiymatlar, n=3):
    natija = []
    for i in range(len(qiymatlar)):
        oyna = qiymatlar[max(0, i - n + 1):i + 1]
        natija.append(sum(oyna) / len(oyna))
    return natija


for nom, qiymatlar in guruhla(oqi(log.splitlines())).items():
    print(nom, silliqla(qiymatlar))
--- hints
- vaqt, datchik, qiymat = satr.split(";") — bo'laklar soni 3 ta bo'lmasa, ValueError chiqadi. float("xato") ham ValueError beradi.
- natija.setdefault(o.datchik, []).append(o.qiymat)
- Oyna: qiymatlar[max(0, i - n + 1):i + 1]
--- expected
masofa [42.5, 41.5]
harorat [24.1]
--- task
`tozala(qiymatlar, k=5)` ni yozing. U `(toza, shubhali)` juftligini qaytarsin: medianadan `k * MAD` dan **ko'proq** uzoqdagi qiymatlar shubhali. Tartib saqlansin. MAD nol bo'lsa, medianaga teng bo'lmagan hamma qiymat shubhali. Bo'sh ro'yxatda `([], [])`.
--- starter
from statistics import median


def tozala(qiymatlar, k=5):
    return qiymatlar, []


print(tozala([20, 21, 20, 22, 21, 500, 19]))
--- checks
assert tozala([20, 21, 20, 22, 21, 500, 19]) == ([20, 21, 20, 22, 21, 19], [500]), f"Sizda {tozala([20, 21, 20, 22, 21, 500, 19])}."
assert tozala([]) == ([], []), "Bo'sh ro'yxat uchun ([], [])."
assert tozala([5, 5, 5, 9, 5]) == ([5, 5, 5, 5], [9]), "MAD nol bo'lgan holat."
assert tozala([10, 12, 14, 16, 18], k=1) == ([12, 14, 16], [10, 18]), "k ni hisobga oling: farq k * MAD dan katta bo'lsa, shubhali."
assert tozala([1, -300, 2, 3, 2, 400]) == ([1, 2, 3, 2], [-300, 400]), "Ikkala tomonga chetga chiqqanlar ham topilsin."
_q = [1, 2, 3]
tozala(_q)
assert _q == [1, 2, 3], "Berilgan ro'yxat o'zgarmasligi kerak."
--- solution
from statistics import median


def tozala(qiymatlar, k=5):
    if not qiymatlar:
        return [], []
    m = median(qiymatlar)
    mad = median(abs(x - m) for x in qiymatlar)
    toza, shubhali = [], []
    for x in qiymatlar:
        (shubhali if abs(x - m) > k * mad else toza).append(x)
    return toza, shubhali


print(tozala([20, 21, 20, 22, 21, 500, 19]))
--- hints
- Avval m = median(qiymatlar), keyin mad = median(abs(x - m) for x in qiymatlar).
- Shart: abs(x - m) > k * mad. MAD nol bo'lsa, u abs(x - m) > 0 ga aylanadi, alohida holat kerak emas.
- Bo'sh ro'yxatda median() xato beradi, uni boshida tekshiring.
--- expected
([20, 21, 20, 22, 21, 19], [500])
