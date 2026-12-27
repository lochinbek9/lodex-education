**Serializatsiya** — xotiradagi obyektni saqlash yoki uzatish mumkin bo'lgan ko'rinishga, ya'ni matn yoki baytlarga aylantirish. Teskari jarayon — **deserializatsiya**. Ma'lumot faylga yozilganda, tarmoqdan yuborilganda yoki boshqa dasturga berilganda shu kerak bo'ladi.

## JSON

JSON (JavaScript Object Notation) — tildan mustaqil matn formati, veb-xizmatlar almashinuvining amaldagi standarti. Python'da `json` moduli ikki juft funksiya beradi:

| Funksiya | Yo'nalishi |
| --- | --- |
| `json.dumps(obyekt)` | obyekt → matn |
| `json.loads(matn)` | matn → obyekt |
| `json.dump(obyekt, fayl)` | obyekt → fayl |
| `json.load(fayl)` | fayl → obyekt |

```python run
import json

matn = json.dumps([1, 2, 3, "a", "b", {"faol": True, "izoh": None}])
print(matn, type(matn).__name__)

obyekt = json.loads(matn)
print(obyekt[5]["faol"], type(obyekt).__name__)
```

Matn ko'rinishi uzatish uchun, obyekt ko'rinishi (lug'at va ro'yxatlar) esa qidirish va o'zgartirish uchun qulay.

## Turlar mosligi

| Python | JSON | Qaytganda |
| --- | --- | --- |
| `dict` | obyekt | `dict`, kalitlar doim matn |
| `list`, `tuple` | massiv | `list` |
| `str` | matn | `str` |
| `int`, `float` | son | `int` yoki `float` |
| `True`, `False`, `None` | `true`, `false`, `null` | o'zi |

Demak, aylanma yo'l har doim ham asl obyektni bermaydi:

```python run
import json

asl = {1: (2, 3)}
qaytgan = json.loads(json.dumps(asl))
print(asl, qaytgan, asl == qaytgan)
```

## Fayl bilan ishlash

```python run
import json

sozlama = {"til": "o'zbekcha", "shahar": "Тошкент", "portlar": [80, 443]}
with open("sozlama.json", "w", encoding="utf-8") as f:
    json.dump(sozlama, f, ensure_ascii=False, indent=2, sort_keys=True)

with open("sozlama.json", encoding="utf-8") as f:
    print(f.read())
print(json.dumps("Тошкент"))        # ensure_ascii=True bo'lsa
```

`ensure_ascii=False` kirill va boshqa harflarni o'z holicha qoldiradi, `indent` o'qishni osonlashtiradi, `separators=(",", ":")` esa hajmni kichraytiradi.

## Boshqa turlar

`datetime`, `Decimal`, `set` va o'z klasslaringiz JSON'da yo'q. Ularni qanday yozishni `default` funksiyasi belgilaydi:

```python run error
import json
from datetime import date
from dataclasses import dataclass, asdict

@dataclass
class Buyurtma:
    raqam: int
    sana: date

def aylantir(x):
    if isinstance(x, date):
        return x.isoformat()
    if isinstance(x, set):
        return sorted(x)
    raise TypeError(f"{type(x).__name__} qo'llanmaydi")

b = Buyurtma(17, date(2026, 9, 1))
matn = json.dumps({**asdict(b), "teglar": {"yangi", "aksiya"}}, default=aylantir)
print(matn)

d = json.loads(matn)
print(Buyurtma(d["raqam"], date.fromisoformat(d["sana"])))
json.dumps({"sana": date(2026, 9, 1)})        # default berilmadi
```

## Xatolarni ushlash

Tashqaridan kelgan matn buzilgan bo'lishi mumkin. JSON'da kalit **qo'shtirnoqda** bo'lishi shart, oxirgi vergul va izoh mumkin emas:

```python run
import json

for matn in ['{"a": 1}', "{'a': 1}", '{"a": 1,}', ""]:
    try:
        print(json.loads(matn))
    except json.JSONDecodeError as xato:
        print(f"{matn!r}: {xato.lineno}-satr, {xato.colno}-ustun")
```

To'g'ri JSON ham kutilgan **tuzilishda** bo'lmasligi mumkin: kerakli kalitlar va turlarni alohida tekshiring. Katta loyihalarda buning uchun `pydantic` yoki `jsonschema` ishlatiladi.

## pickle

`pickle` deyarli har qanday Python obyektini baytlarga aylantiradi va turini to'liq saqlaydi, lekin natijani faqat Python o'qiydi. Python 2 dagi tezkor `cPickle` hozir `pickle` ning ichida:

```python run
import pickle
from datetime import date

asl = {1: (2, 3), "toplam": {5}, "sana": date(2026, 9, 1)}
baytlar = pickle.dumps(asl)
print(type(baytlar).__name__, pickle.loads(baytlar) == asl)
```

> **Notanish manbadan kelgan pickle'ni hech qachon ochmang.** Deserializatsiya paytida ichiga yozilgan ixtiyoriy kod bajarilishi mumkin. Bu nazariy xavf emas, keng tarqalgan hujum usuli.

## Qaysi formatni tanlash

| Format | Qachon |
| --- | --- |
| JSON | dasturlararo almashinuv, API, sozlama |
| CSV | oddiy jadval, Excel |
| TOML (`tomllib`, 3.11) | odam tahrirlaydigan sozlama fayli |
| `pickle` | faqat o'z dasturingiz ichidagi vaqtinchalik kesh |
| SQLite (`sqlite3`) | ko'p yozuv, qidirish va yangilash |
--- task
`xodim_qosh(maoshlar_json, ism, maosh)` funksiyasini yozing. U JSON matnini lug'atga aylantirib, yangi xodimni qo'shadi va natijani yana **JSON matni** qilib qaytaradi.
--- starter
import json

def xodim_qosh(maoshlar_json, ism, maosh):
    return maoshlar_json

maoshlar = '{"Ali": 300, "Jamila": 400}'
yangi = xodim_qosh(maoshlar, "Laylo", 800)
print(yangi)
--- checks
_r = xodim_qosh('{"A": 1}', "B", 2)
assert isinstance(_r, str), "Funksiya matn qaytarishi kerak: json.dumps() ishlating."
assert json.loads(_r) == {"A": 1, "B": 2}, f"Natijada ikkala xodim ham bo'lishi kerak, hozir: {_r}"
assert json.loads(yangi) == {"Ali": 300, "Jamila": 400, "Laylo": 800}, "yangi ichida uchta xodim bo'lishi kerak."
--- solution
import json

def xodim_qosh(maoshlar_json, ism, maosh):
    maoshlar = json.loads(maoshlar_json)
    maoshlar[ism] = maosh
    return json.dumps(maoshlar)

maoshlar = '{"Ali": 300, "Jamila": 400}'
yangi = xodim_qosh(maoshlar, "Laylo", 800)
print(yangi)
--- hints
- Avval json.loads() bilan lug'at oling.
- Qiymatni qo'shgach, json.dumps() natijasini qaytaring.
--- expected
{"Ali": 300, "Jamila": 400, "Laylo": 800}
--- task
`json` sana va `set` ni bilmaydi. Yozing:

- `matnga(x)` — JSON matni. `date` → `{"__sana__": "2026-09-01"}`, `set` → `{"__toplam__": [saralangan]}`. Boshqa notanish turda odatdagi `TypeError`;
- `matndan(s)` — uni aslidagidek tiklaydi.

`matndan(matnga(x)) == x` bo'lishi kerak, ichma-ich tuzilmada ham.
--- starter
import json
from datetime import date

def matnga(x):
    return json.dumps(x, ensure_ascii=False)

def matndan(s):
    return json.loads(s)

m = {"ism": "Laylo"}          # sana va to'plam ham qo'shib ko'ring
print(matnga(m))
print(matndan(matnga(m)) == m)
--- checks
_x = {"s": date(2026, 9, 1), "t": {3, 1, 2}, "i": [{"d": date(2027, 1, 2)}, None], "n": "Oʻ"}
try:
    _j = matnga(_x)
except TypeError as e:
    raise AssertionError(f"matnga: {e}. json.dumps ning default parametridan foydalaning.")
assert json.loads(_j)["s"] == {"__sana__": "2026-09-01"} and json.loads(_j)["t"] == {"__toplam__": [1, 2, 3]}, f"Format noto'g'ri: {_j}"
assert matndan(_j) == _x, f"Tiklangani asliga teng emas: {matndan(_j)}"
assert "Oʻ" in _j, "ensure_ascii=False qolsin."
try:
    matnga({"f": print}); raise AssertionError("Notanish turda TypeError chiqishi kerak.")
except TypeError: pass
--- solution
import json
from datetime import date

def _kodla(x):
    if isinstance(x, date):
        return {"__sana__": x.isoformat()}
    if isinstance(x, set):
        return {"__toplam__": sorted(x)}
    raise TypeError(f"{type(x).__name__} JSON ga aylanmaydi")

def _tikla(d):
    if "__sana__" in d:
        return date.fromisoformat(d["__sana__"])
    if "__toplam__" in d:
        return set(d["__toplam__"])
    return d

def matnga(x):
    return json.dumps(x, ensure_ascii=False, default=_kodla)

def matndan(s):
    return json.loads(s, object_hook=_tikla)

m = {"ism": "Laylo", "kelgan": date(2026, 9, 1), "tillar": {"uz", "ru"}}
print(matnga(m))
print(matndan(matnga(m)) == m)
--- hints
- json.dumps(..., default=f): f notanish obyekt uchun chaqiriladi.
- json.loads(..., object_hook=g): g har bir lug'at uchun chaqiriladi.
--- expected
{"ism": "Laylo", "kelgan": {"__sana__": "2026-09-01"}, "tillar": {"__toplam__": ["ru", "uz"]}}
True
