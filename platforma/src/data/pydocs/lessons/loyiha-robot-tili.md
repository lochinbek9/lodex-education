Bu loyihada o'z buyruqlar tilingizni bajaradigan kichik **interpretator** yozasiz. Python'ning o'zi ham, SQL ham, shablon tillari ham shu bosqichlardan o'tadi: matnni o'qish, tuzilmaga aylantirish, bajarish.

```text
OLDINGA 5
ONGGA
OLDINGA 3
# bu izoh
TAKROR 4 OLDINGA 1
```

| Buyruq | Ma'nosi |
| --- | --- |
| `OLDINGA n` | qaragan tomoniga `n` katak |
| `ONGGA`, `CHAPGA` | joyida 90° burilish |
| `TAKROR k buyruq` | buyruqni `k` marta bajarish |

Robot `(0, 0)` da, shimolga (`y` ortadigan tomonga) qarab turadi.

## Matndan so'zlarga

Birinchi bosqich **leksik tahlil**: bo'sh satr va izohlar tashlanadi, qolgani so'zlarga bo'linadi. Satr raqamini shu yerdayoq saqlab qolish kerak, aks holda xato xabarida uni ko'rsatib bo'lmaydi.

```python run
def satrlar(dastur):
    for raqam, satr in enumerate(dastur.splitlines(), start=1):
        satr = satr.split("#")[0].strip()
        if satr:
            yield raqam, satr.split()

for x in satrlar("OLDINGA 5\n\n# izoh\nONGGA   # burilish"):
    print(x)
```

## Yo'nalishni saqlash

Yo'nalishni `"shimol"` kabi matn bilan saqlasak, burilish uchun to'rtta shart kerak bo'ladi. Vektorlarni soat strelkasi bo'yicha ro'yxatga yozsak, burilish indeksni siljitishga aylanadi:

```python run
YONALISH = [(0, 1), (1, 0), (0, -1), (-1, 0)]   # shimol, sharq, janub, g'arb

i = 0
for burilish in (1, 1, 1, 1, -1):
    i = (i + burilish) % 4
    print(i, YONALISH[i])
```

`% 4` ro'yxat oxiridan boshiga qaytaradi. Python'da `-1 % 4` natijasi `3`, shuning uchun chapga burilish ham alohida shartsiz ishlaydi.

## Xato xabari ham mahsulotning bir qismi

Foydalanuvchi `UCH 5` deb yozsa, `KeyError: 'UCH'` unga hech narsa bermaydi. Ichki xatoni ushlab, satr raqami bilan qayta chiqaramiz. `from e` asl sababni traceback'da saqlab qoladi:

```python run error
def bajar(raqam, sozlar):
    try:
        print("qadam:", int(sozlar[1]))
    except (ValueError, IndexError) as e:
        raise ValueError(f"{raqam}-satr: {' '.join(sozlar)!r} tushunarsiz") from e

bajar(1, ["OLDINGA", "5"])
bajar(2, ["OLDINGA", "besh"])
```

## Rekursiya qayerda kerak

`TAKROR 2 TAKROR 3 OLDINGA 1` da buyruq ichida buyruq turibdi. Bitta buyruqni bajaradigan metod qolgan so'zlar bilan **o'zini** chaqirsa, ichma-ichlikning chuqurligi ahamiyatsiz bo'lib qoladi.

Blokli til (ikkinchi mashq) uchun bu yetmaydi: blok bir necha satrdan iborat. U yerda avval matndan **daraxt** quriladi, keyin daraxt bajariladi:

```text
TAKROR 2            [("TAKROR", 2, [
  OLDINGA 3             ("OLDINGA", 3),
  ONGGA                 ("ONGGA",),
OXIRI                ])]
```

O'qish va bajarish ajratilgani uchun daraxtni bajarmasdan tekshirish, soddalashtirish yoki boshqa tilga o'girish mumkin. Python'ning `ast` moduli xuddi shu ishni qiladi.

## Kengaytirish

Portfolioga qo'yish uchun platformadagi yechim yetmaydi, u hammada bir xil. Loyihani o'zingizniki qiling:

- `AGAR DEVOR` sharti va devorli maydon;
- o'zgaruvchilar: `QIYMAT n 5`, `OLDINGA n`;
- dasturni fayldan o'qiydigan `argparse` buyrug'i va `pytest` testlari.
--- task
`Robot` klassini tugating. `bajar(dastur)` matndagi buyruqlarni bajarib, `(x, y)` ni qaytarsin. Noma'lum buyruqda `ValueError` chiqsin, xabarida **satr raqami** bo'lsin (1 dan).
--- starter
class Robot:
    YONALISH = [(0, 1), (1, 0), (0, -1), (-1, 0)]

    def __init__(self):
        self.x = self.y = 0
        self.y_i = 0

    def buyruq(self, sozlar):
        """Bitta buyruqni bajaradi: ["OLDINGA", "5"]"""

    def bajar(self, dastur):
        return self.x, self.y


dastur = """
OLDINGA 5
ONGGA
OLDINGA 3
"""
print(Robot().bajar(dastur))
--- checks
assert Robot().bajar("OLDINGA 5\nONGGA\nOLDINGA 3") == (3, 5), f"Kutilgan (3, 5), sizda {Robot().bajar(chr(10).join(['OLDINGA 5', 'ONGGA', 'OLDINGA 3']))}."
assert Robot().bajar("CHAPGA\nOLDINGA 2") == (-2, 0), "CHAPGA dan keyin robot g'arbga qaraydi."
assert Robot().bajar("\n# izoh\n\nOLDINGA 1\n") == (0, 1), "Bo'sh satr va izohlar tashlab ketilsin."
assert Robot().bajar("TAKROR 4 OLDINGA 2") == (0, 8), "TAKROR 4 OLDINGA 2 → (0, 8)."
assert Robot().bajar("TAKROR 3 ONGGA\nOLDINGA 1") == (-1, 0), "Uch marta o'ngga = bir marta chapga."
assert Robot().bajar("TAKROR 2 TAKROR 3 OLDINGA 1") == (0, 6), "Ichma-ich TAKROR ham ishlashi kerak."
try:
    Robot().bajar("OLDINGA 1\n\nUCH 5")
    _e = None
except ValueError as e:
    _e = str(e)
assert _e is not None, "Noma'lum buyruqda ValueError chiqishi kerak."
assert "3" in _e, f"Xabarda satr raqami (3) bo'lishi kerak: {_e!r}"
--- solution
class Robot:
    YONALISH = [(0, 1), (1, 0), (0, -1), (-1, 0)]

    def __init__(self):
        self.x = self.y = 0
        self.y_i = 0

    def buyruq(self, sozlar):
        """Bitta buyruqni bajaradi: ["OLDINGA", "5"]"""
        nom, *qolgan = sozlar
        if nom == "OLDINGA":
            dx, dy = self.YONALISH[self.y_i]
            n = int(qolgan[0])
            self.x += dx * n
            self.y += dy * n
        elif nom == "ONGGA":
            self.y_i = (self.y_i + 1) % 4
        elif nom == "CHAPGA":
            self.y_i = (self.y_i - 1) % 4
        elif nom == "TAKROR":
            for _ in range(int(qolgan[0])):
                self.buyruq(qolgan[1:])
        else:
            raise ValueError(f"noma'lum buyruq «{nom}»")

    def bajar(self, dastur):
        for raqam, satr in enumerate(dastur.splitlines(), start=1):
            satr = satr.strip()
            if not satr or satr.startswith("#"):
                continue
            try:
                self.buyruq(satr.split())
            except (ValueError, IndexError) as e:
                raise ValueError(f"{raqam}-satr: {e}") from e
        return self.x, self.y


dastur = """
OLDINGA 5
ONGGA
OLDINGA 3
"""
print(Robot().bajar(dastur))
--- hints
- Satr raqami uchun: for raqam, satr in enumerate(dastur.splitlines(), start=1)
- nom, *qolgan = sozlar — birinchi so'z va qolganlari.
- TAKROR: for _ in range(int(qolgan[0])): self.buyruq(qolgan[1:])
- bajar ichida ValueError ni ushlab, satr raqami bilan qayta chiqaring.
--- expected
(3, 5)
--- task
Endi til bloklarni ham tushunsin. `tahlil(dastur)` matnni daraxtga aylantirsin: har buyruq — kortej, `TAKROR` ning uchinchi elementi — ichki buyruqlar ro'yxati. Bloklar ichma-ich bo'lishi mumkin. Yopilmagan `TAKROR` va ortiqcha `OXIRI` uchun `ValueError` chiqsin. `yoy(daraxt)` esa daraxtni takrorlarsiz tekis ro'yxatga yoysin.
--- starter
def tahlil(dastur):
    return []


def yoy(daraxt):
    return []


dastur = """
TAKROR 2
  OLDINGA 3
  ONGGA
OXIRI
"""
print(tahlil(dastur))
print(yoy(tahlil(dastur)))
--- checks
assert tahlil("OLDINGA 5\nONGGA") == [("OLDINGA", 5), ("ONGGA",)], f"Oddiy buyruqlar: {tahlil(chr(10).join(['OLDINGA 5', 'ONGGA']))}"
assert tahlil("TAKROR 2\nOLDINGA 3\nOXIRI") == [("TAKROR", 2, [("OLDINGA", 3)])], "TAKROR ichidagi buyruqlar uchinchi elementda, ro'yxatda turishi kerak."
_d = "TAKROR 2\n TAKROR 3\n  OLDINGA 1\n OXIRI\n ONGGA\nOXIRI\nCHAPGA"
assert tahlil(_d) == [("TAKROR", 2, [("TAKROR", 3, [("OLDINGA", 1)]), ("ONGGA",)]), ("CHAPGA",)], "Ichma-ich bloklar noto'g'ri o'qildi."
assert yoy(tahlil(_d)) == ([("OLDINGA", 1)] * 3 + [("ONGGA",)]) * 2 + [("CHAPGA",)], "yoy ichma-ich takrorlarni to'liq yoyishi kerak."
assert yoy(tahlil("TAKROR 0\nONGGA\nOXIRI")) == [], "TAKROR 0 hech narsa bermaydi."
for _x, _n in (("TAKROR 2\nONGGA", "Yopilmagan TAKROR"), ("ONGGA\nOXIRI", "Ortiqcha OXIRI")):
    try:
        tahlil(_x)
        _ok = False
    except ValueError:
        _ok = True
    assert _ok, f"{_n} uchun ValueError chiqishi kerak."
--- solution
def tahlil(dastur):
    ildiz = []
    stek = [ildiz]                      # oxirgisi — hozir to'ldirilayotgan blok
    for raqam, satr in enumerate(dastur.splitlines(), start=1):
        sozlar = satr.split("#")[0].split()
        if not sozlar:
            continue
        nom, *qolgan = sozlar
        if nom == "OXIRI":
            if len(stek) == 1:
                raise ValueError(f"{raqam}-satr: ortiqcha OXIRI")
            stek.pop()
        elif nom == "TAKROR":
            ichki = []
            stek[-1].append((nom, int(qolgan[0]), ichki))
            stek.append(ichki)
        else:
            stek[-1].append((nom, *map(int, qolgan)))
    if len(stek) > 1:
        raise ValueError("TAKROR yopilmagan: OXIRI yetishmaydi")
    return ildiz


def yoy(daraxt):
    natija = []
    for buyruq in daraxt:
        if buyruq[0] == "TAKROR":
            natija += yoy(buyruq[2]) * buyruq[1]
        else:
            natija.append(buyruq)
    return natija


dastur = """
TAKROR 2
  OLDINGA 3
  ONGGA
OXIRI
"""
print(tahlil(dastur))
print(yoy(tahlil(dastur)))
--- hints
- Stek ishlating: unda hozir to'ldirilayotgan ro'yxatlar turadi, eng ustida — eng ichki blok.
- TAKROR da bo'sh ro'yxat yarating, uni kortej ichiga ham, stekka ham qo'ying: ikkalasi bitta obyekt.
- OXIRI da stek.pop(). Stekda faqat ildiz qolgan bo'lsa, bu ortiqcha OXIRI.
- yoy rekursiv: natija += yoy(ichki) * marta.
--- expected
[('TAKROR', 2, [('OLDINGA', 3), ('ONGGA',)])]
[('OLDINGA', 3), ('ONGGA',), ('OLDINGA', 3), ('ONGGA',)]
