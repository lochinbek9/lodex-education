**Lug'at** (`dict`) — kalit va qiymat juftliklari to'plami. Ro'yxatda element raqami bo'yicha olinsa, lug'atda **kalit** bo'yicha olinadi. U Python'ning markaziy tuzilmasi: modul nomlari, obyekt atributlari va JSON ma'lumoti ham lug'atda saqlanadi.

```python run
telefon = {}
telefon["Karimov"] = 938477566
telefon["Aliyeva"] = 938377264
print(telefon)

xodim = {"ism": "Laylo", "lavozim": "analitik", "maosh": 5100}
print(xodim["lavozim"], len(xodim))
print(dict(a=1, b=2), dict([("x", 10), ("y", 20)]), dict(zip("ab", [1, 2])))
```

## Kalit qanday bo'lishi kerak

Lug'at — **xesh-jadval**. Kalitdan `hash()` hisoblanadi va qiymatning joyi shundan topiladi. Shuning uchun qidirish, qo'shish va o'chirish o'rtacha **O(1)**: million yozuvda ham, o'nta yozuvda ham deyarli bir xil vaqt.

Buning evaziga kalit **xeshlanadigan** bo'lishi kerak: son, matn, tuple mumkin, ro'yxat yoki lug'at mumkin emas:

```python run error
jadval = {("2026", "sentabr"): 120, 7: "yetti"}
print(jadval["2026", "sentabr"])
print(hash("a") == hash("a"), hash(1) == hash(1.0))
jadval[[1, 2]] = "ro'yxat"
```

`1` va `1.0` teng va xeshi bir xil, shuning uchun ular **bitta** kalit hisoblanadi.

## Yo'q kalit

`d[k]` topilmasa `KeyError` beradi. Kalit bo'lmasligi odatiy hol bo'lsa, `get()` ishlatiladi. Kalit **bo'lishi shart** bo'lsa, `[ ]` yozing: xato yashirilmaydi.

```python run
narxlar = {"non": 4000, "sut": 12000}
print("non" in narxlar)
print(narxlar.get("choy"), narxlar.get("choy", 0))
print(narxlar.setdefault("choy", 25000), narxlar)     # yo'q bo'lsa, qo'shib qaytaradi
```

## Aylanib chiqish

```python run
aholi = {"Toshkent": 3.0, "Samarqand": 0.6, "Buxoro": 0.3}
for shahar, soni in aholi.items():
    print(f"{shahar:<10} {soni:>4} mln")

print(list(aholi), list(aholi.values()))
print(sorted(aholi, key=aholi.get))          # qiymati bo'yicha saralangan kalitlar
```

Python 3.7 dan boshlab lug'at elementlarni **qo'shilgan tartibda** saqlaydi, bu til standartiga kiritilgan. Eski qo'llanmalardagi "lug'at tartibni saqlamaydi" degan gap eskirgan.

`keys()`, `values()`, `items()` nusxa emas, **jonli ko'rinish** qaytaradi: lug'at o'zgarsa, ular ham o'zgaradi. Aylanayotganda kalit qo'shish yoki o'chirish mumkin emas:

```python run error
d = {"a": 1, "b": 2}
for k in d:
    if d[k] == 1:
        del d[k]
```

To'g'ri yo'li — yangi lug'at yaratish yoki `list(d)` ustidan yurish.

## O'zgartirish va o'chirish

```python run
ombor = {"olma": 5, "nok": 2, "uzum": 9}
ombor["olma"] += 10
ombor.update({"anor": 4, "nok": 3})
del ombor["nok"]
print(ombor.pop("uzum"), ombor.pop("behi", None))
print(ombor)

standart = {"til": "uz", "mavzu": "yorug'"}
shaxsiy = {"mavzu": "qorong'i"}
print(standart | shaxsiy)        # birlashtirish (3.9), o'ngdagisi ustun
```

## Lug'at ifodasi

```python run
narxlar = {"non": 4000, "sut": 12000, "choy": 25000}
print({k: v * 110 // 100 for k, v in narxlar.items() if v > 10000})
print({v: k for k, v in narxlar.items()})      # kalit va qiymatni almashtirish
```

## Sanash va guruhlash

Eng ko'p uchraydigan ikki masala uchun `collections` da tayyor turlar bor:

```python run
from collections import Counter, defaultdict

print(Counter("abrakadabra").most_common(2))

savdo = [("Toshkent", 120), ("Buxoro", 45), ("Toshkent", 80)]
guruh = defaultdict(list)            # yo'q kalitga bo'sh ro'yxat yaratadi
for shahar, summa in savdo:
    guruh[shahar].append(summa)
print(dict(guruh))
print({k: sum(v) for k, v in guruh.items()})
```

> `defaultdict` da shunchaki **o'qish** ham kalit yaratadi. Bor-yo'qligini tekshirish uchun `in` ishlating.

## Ichma-ich lug'atlar

JSON ma'lumotlar odatda shunday ko'rinadi. Oraliq kalit bo'lmasligi mumkin bo'lsa, `get()` ni zanjir qiling:

```python run
javob = {"mijoz": {"ism": "Laylo", "manzil": {"shahar": "Buxoro"}}}
print(javob["mijoz"]["manzil"]["shahar"])
print(javob.get("kompaniya", {}).get("nomi", "ko'rsatilmagan"))
```

Kalitlar to'plami doim bir xil bo'lsa (masalan, har bir xodimda ism va maosh), lug'at o'rniga `dataclass` tushunarliroq.
--- task
Savdo yozuvlari `(shahar, mahsulot, summa)` ko'rinishida berilgan. Hosil qiling:

- `jami` — har bir shahar bo'yicha umumiy summa: `{shahar: summa}`;
- `mahsulotlar` — har bir shaharda sotilgan mahsulotlar, takrorsiz va alifbo tartibida: `{shahar: [mahsulot, ...]}`;
- `yetakchi` — umumiy summasi eng katta shahar nomi.
--- starter
savdo = [
    ("Toshkent", "monitor", 2150),
    ("Buxoro", "noutbuk", 8900),
    ("Toshkent", "noutbuk", 9200),
    ("Samarqand", "monitor", 2100),
    ("Toshkent", "monitor", 2150),
    ("Buxoro", "klaviatura", 300),
]

jami = {}
mahsulotlar = {}
yetakchi = None

for shahar, mahsulot, summa in savdo:
    pass

print(jami)
print(mahsulotlar)
print(yetakchi)
--- checks
assert dict(jami) == {"Toshkent": 13500, "Buxoro": 9200, "Samarqand": 2100}, f"jami: {dict(jami)}"
assert {k: list(v) for k, v in mahsulotlar.items()} == {"Toshkent": ["monitor", "noutbuk"], "Buxoro": ["klaviatura", "noutbuk"], "Samarqand": ["monitor"]}, f"mahsulotlar: {dict(mahsulotlar)}. Takror bo'lmasin, tartib alifbo bo'yicha."
assert yetakchi == "Toshkent", f"yetakchi: {yetakchi}. max(jami, key=jami.get)"
assert "13500" not in _src, "Javobni qo'lda yozmang, savdo ro'yxatidan hisoblang."
--- solution
savdo = [
    ("Toshkent", "monitor", 2150),
    ("Buxoro", "noutbuk", 8900),
    ("Toshkent", "noutbuk", 9200),
    ("Samarqand", "monitor", 2100),
    ("Toshkent", "monitor", 2150),
    ("Buxoro", "klaviatura", 300),
]

jami = {}
guruh = {}

for shahar, mahsulot, summa in savdo:
    jami[shahar] = jami.get(shahar, 0) + summa
    guruh.setdefault(shahar, set()).add(mahsulot)

mahsulotlar = {shahar: sorted(nomlar) for shahar, nomlar in guruh.items()}
yetakchi = max(jami, key=jami.get)

print(jami)
print(mahsulotlar)
print(yetakchi)
--- hints
- Yig'ish: jami[shahar] = jami.get(shahar, 0) + summa
- Takrorsiz yig'ish: guruh.setdefault(shahar, set()).add(mahsulot)
- Oxirida har bir to'plamni sorted() bilan ro'yxatga aylantiring.
--- expected
{'Toshkent': 13500, 'Buxoro': 9200, 'Samarqand': 2100}
{'Toshkent': ['monitor', 'noutbuk'], 'Buxoro': ['klaviatura', 'noutbuk'], 'Samarqand': ['monitor']}
Toshkent
--- task
`birlashtir(asosiy, ustki)` — ikki sozlama lug'atini **chuqur** birlashtirsin: ikkala tomonda ham lug'at bo'lsa, ichiga kiradi, aks holda `ustki` qiymati ustun. Yangi lug'at qaytsin, berilganlar **o'zgarmasin**.

`yoy(d)` — ichma-ich lug'atni nuqtali kalitlarga yoysin: `{"db": {"port": 1}}` → `{"db.port": 1}`.
--- starter
def birlashtir(asosiy, ustki):
    return asosiy | ustki

def yoy(d, bosh=""):
    return d

standart = {"db": {"host": "localhost", "port": 5432}, "debug": False}
print(birlashtir(standart, {"db": {"port": 6000}}))
print(yoy(standart))
--- checks
_a = {"db": {"h": "l", "p": 1}, "d": False, "r": [1]}
_u = {"db": {"p": 2, "x": {"y": 3}}, "r": [2], "yangi": 1}
import copy as _c
_a0, _u0 = _c.deepcopy(_a), _c.deepcopy(_u)
_n = birlashtir(_a, _u)
assert _n == {"db": {"h": "l", "p": 2, "x": {"y": 3}}, "d": False, "r": [2], "yangi": 1}, f"Natija: {_n}"
assert _a == _a0 and _u == _u0, "Berilgan lug'atlar o'zgarmasin."
_n["db"]["h"] = "z"
assert _a["db"]["h"] == "l", "Ichki lug'at ham yangi bo'lsin, asl bilan umumiy emas."
assert birlashtir({"a": {"b": 1}}, {"a": 5}) == {"a": 5} and birlashtir({"a": 5}, {"a": {"b": 1}}) == {"a": {"b": 1}}, "Faqat bir tomon lug'at bo'lsa, ustki qiymat olinadi."
assert yoy({"db": {"h": 1, "x": {"y": 2}}, "d": False}) == {"db.h": 1, "db.x.y": 2, "d": False}, f"yoy natijasi: {yoy({'db': {'h': 1, 'x': {'y': 2}}, 'd': False})}"
--- solution
def birlashtir(asosiy, ustki):
    natija = dict(asosiy)
    for k, v in ustki.items():
        eski = natija.get(k)
        if isinstance(eski, dict) and isinstance(v, dict):
            v = birlashtir(eski, v)
        natija[k] = v
    return natija

def yoy(d, bosh=""):
    natija = {}
    for k, v in d.items():
        if isinstance(v, dict):
            natija |= yoy(v, f"{bosh}{k}.")
        else:
            natija[bosh + k] = v
    return natija

standart = {"db": {"host": "localhost", "port": 5432}, "debug": False}
print(birlashtir(standart, {"db": {"port": 6000}}))
print(yoy(standart))
--- hints
- Ikkala qiymat ham dict bo'lsa, funksiyaning o'zini chaqiring.
- yoy da hozirgacha yig'ilgan boshlanmani argument qilib uzating.
--- expected
{'db': {'host': 'localhost', 'port': 6000}, 'debug': False}
{'db.host': 'localhost', 'db.port': 5432, 'debug': False}
