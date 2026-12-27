**Serializatsiya** — dasturdagi ma'lumotni fayl yoki tarmoq orqali uzatib bo'ladigan matn yoki baytlarga aylantirish. Teskarisi — deserializatsiya.

## JSON

JSON — dasturlar orasida ma'lumot almashishning eng keng tarqalgan usuli. Uni deyarli barcha tillar tushunadi va odam ham o'qiy oladi:

```python run
import json

robot = {"nom": "Rover", "tezlik": 50, "faol": True, "egasi": None}
matn = json.dumps(robot)
print(matn)
print(type(matn))

qaytgan = json.loads(matn)
print(qaytgan["tezlik"] + 10)
```

`dumps` va `loads` oxiridagi `s` — *string*, ya'ni matn bilan ishlaydi. Fayl uchun `dump` va `load` bor:

```python run
import json

sozlama = {"til": "o'zbekcha", "ranglar": ["ko'k", "oq"]}
with open("sozlama.json", "w", encoding="utf-8") as f:
    json.dump(sozlama, f, ensure_ascii=False, indent=2)

with open("sozlama.json", encoding="utf-8") as f:
    print(f.read())
with open("sozlama.json", encoding="utf-8") as f:
    print(json.load(f) == sozlama)
```

`indent` matnni chiroyli joylashtiradi, `ensure_ascii=False` esa kirill kabi harflarni o'z holicha qoldiradi.

| Python | JSON |
| --- | --- |
| `dict` | obyekt `{}` |
| `list`, `tuple` | massiv `[]` |
| `str`, `int`, `float` | matn, son |
| `True`, `False`, `None` | `true`, `false`, `null` |

Ikki narsaga ehtiyot bo'ling: `tuple` ro'yxat bo'lib qaytadi, lug'atning son kalitlari esa matnga aylanadi:

```python run
import json
print(json.loads(json.dumps({1: (2, 3)})))
```

Noto'g'ri matn kelsa, `json.JSONDecodeError` chiqadi:

```python run
import json

try:
    json.loads("{nom: Rover}")
except json.JSONDecodeError as xato:
    print("JSON buzilgan:", xato.lineno, "-satr")
```

## pickle

`pickle` deyarli har qanday Python obyektini baytlarga aylantiradi, lekin natijani faqat Python o'qiydi:

```python run
import pickle

malumot = {1: (2, 3), "toplam": {5}}
baytlar = pickle.dumps(malumot)
print(type(baytlar))
print(pickle.loads(baytlar) == malumot)
```

> Notanish manbadan kelgan pickle faylini **hech qachon** ochmang: u ochilayotganda zararli kod ishga tushishi mumkin. Ma'lumot almashish uchun JSON ishlating.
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
