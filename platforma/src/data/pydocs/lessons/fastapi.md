**FastAPI** — Python'da API yozish uchun eng ko'p tanlanadigan freymvorklardan biri. Tur izohlaringizdan u tekshiruv, hujjat va sxemani o'zi yasaydi. Django — tayyor admin panel va ORM bilan "hammasi ichida" yechim, Flask — ixcham va erkin.

> Server brauzerda ishlamaydi. Misollarni kompyuteringizda sinang: `pip install "fastapi[standard]"`.

## Birinchi xizmat

```python local
from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI(title="Ombor")

@app.get("/")
def salom():
    return {"xabar": "ishlayapti"}

@app.get("/mahsulot/{mid}")
def mahsulot(mid: int, batafsil: bool = False):
    return {"id": mid, "batafsil": batafsil}

mijoz = TestClient(app)                              # serversiz sinash
print(mijoz.get("/mahsulot/7?batafsil=true").json())
print(mijoz.get("/mahsulot/abc").status_code)        # 422: int emas
```

Ishga tushirish: `fastapi dev main.py`. Hujjat o'zi paydo bo'ladi: `http://127.0.0.1:8000/docs`.

Yo'ldagi `{mid}` — yo'l parametri, qolgan oddiy argumentlar — so'rov parametrlari. Tur izohi tekshiruv va aylantirishni bajaradi.

## So'rov tanasi va javob modeli

```python local
from fastapi import FastAPI, HTTPException, status
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

class MahsulotKirish(BaseModel):
    nom: str = Field(min_length=2, max_length=50)
    narx: int = Field(gt=0)

class MahsulotChiqish(MahsulotKirish):
    id: int

app = FastAPI()
baza: dict[int, dict] = {}

@app.post("/mahsulot", response_model=MahsulotChiqish, status_code=status.HTTP_201_CREATED)
def yarat(m: MahsulotKirish):
    if any(x["nom"] == m.nom for x in baza.values()):
        raise HTTPException(409, "bunday mahsulot bor")
    mid = len(baza) + 1
    baza[mid] = {"id": mid, "tannarx": 1, **m.model_dump()}      # tannarx ichki ma'lumot
    return baza[mid]

@app.get("/mahsulot/{mid}", response_model=MahsulotChiqish)
def ol(mid: int):
    if mid not in baza:
        raise HTTPException(404, "topilmadi")
    return baza[mid]

c = TestClient(app)
print(c.post("/mahsulot", json={"nom": "daftar", "narx": 5000}).json())
print(c.post("/mahsulot", json={"nom": "daftar", "narx": 5000}).status_code)     # 409
print(c.post("/mahsulot", json={"nom": "x", "narx": -1}).status_code)            # 422
print(c.get("/mahsulot/99").json())
```

`response_model` ichki maydonlarni (`tannarx`, parol xeshi) tashqariga chiqarmaydi. Kirish va chiqish modellarini **ajrating**: foydalanuvchi `id` yoki `admin=true` yubora olmasin.

## Bog'liqliklar

`Depends` umumiy narsalarni uzatadi: baza ulanishi, joriy foydalanuvchi. Testda almashtirish oson:

```python local
from typing import Annotated
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()

def baza():
    db = {"ulanish": "haqiqiy"}
    try:
        yield db
    finally:
        db.clear()                       # so'rovdan keyin yopiladi

def foydalanuvchi(x_token: Annotated[str | None, Header()] = None):
    if x_token != "sinov-tokeni":        # haqiqiy loyihada JWT yoki sessiya
        raise HTTPException(401, "kirish kerak")
    return "laylo"

@app.get("/men")
def men(kim: Annotated[str, Depends(foydalanuvchi)], db: Annotated[dict, Depends(baza)]):
    return {"kim": kim, "db": db["ulanish"]}

c = TestClient(app)
print(c.get("/men").status_code, c.get("/men", headers={"X-Token": "sinov-tokeni"}).json())

app.dependency_overrides[baza] = lambda: {"ulanish": "soxta"}
print(c.get("/men", headers={"X-Token": "sinov-tokeni"}).json())
```

## def yoki async def

- `async def` — ichida faqat asinxron chaqiruvlar (`await`) bo'lsa;
- oddiy `def` — bloklaydigan kutubxona (`requests`, `sqlite3`) ishlatilsa. FastAPI uni alohida oqimda bajaradi.

`async def` ichida bloklaydigan chaqiruv **butun serverni** to'xtatadi. Bu FastAPI'dagi eng ko'p uchraydigan xato.

## REST tuzilishi

| Amal | Yo'l |
| --- | --- |
| ro'yxat | `GET /buyurtmalar?holat=yangi&limit=20` |
| bittasi | `GET /buyurtmalar/17` |
| yaratish | `POST /buyurtmalar` |
| qisman o'zgartirish | `PATCH /buyurtmalar/17` |
| o'chirish | `DELETE /buyurtmalar/17` |

Yo'lda **ot**, metodda **fe'l**: `/buyurtmaYarat` emas. Ro'yxat doim chegaralangan (`limit`, eng ko'pi bilan). Katta o'zgarishda versiya: `/v2/...`.

## Katta loyiha

Marshrutlar `APIRouter` bilan fayllarga bo'linadi. Marshrut funksiyasi yupqa bo'lsin: so'rovni oladi, **xizmat** funksiyasini chaqiradi, javob qaytaradi. Biznes qoidalari FastAPI'dan mustaqil turadi va alohida sinaladi.

Uzoq ish (email, hisobot) so'rov ichida bajarilmaydi. Kichigi uchun `BackgroundTasks`, jiddiyi uchun navbat: Celery, RQ yoki Dramatiq va Redis.
--- task
Freymvork ichida nima borligini tushunish uchun kichik **marshrutizator** yozing. `Ilova`:

- `@ilova.yol("GET", "/mahsulot/{id}")` — funksiyani ro'yxatga oladi;
- `ilova.sorov(metod, yol)` — `(status, natija)` qaytaradi;
- `{id}` qiymati funksiyaga **nomli** argument bo'lib uzatiladi. Parametr `int` deb izohlangan bo'lsa, songa aylantiriladi, aylanmasa `(422, None)`;
- yo'l topilmasa `(404, None)`, yo'l bor, metod mos emas — `(405, None)`.
--- starter
import inspect

class Ilova:
    def __init__(self):
        self.yollar = []

    def yol(self, metod, andoza):
        def oram(f):
            return f
        return oram

    def sorov(self, metod, yol):
        return 404, None

app = Ilova()

@app.yol("GET", "/mahsulot/{mid}")
def mahsulot(mid: int):
    return {"id": mid}

print(app.sorov("GET", "/mahsulot/7"))
print(app.sorov("GET", "/mahsulot/abc"))
print(app.sorov("POST", "/mahsulot/7"), app.sorov("GET", "/yoq"))
--- checks
_a = Ilova()
@_a.yol("GET", "/m/{mid}")
def _m(mid: int): return ("m", mid)
@_a.yol("POST", "/m")
def _y(): return "yaratildi"
@_a.yol("GET", "/m")
def _l(): return []
@_a.yol("GET", "/f/{ism}/b/{n}")
def _f(n: int, ism): return (ism, n)
assert _a.sorov("GET", "/m/7") == (200, ("m", 7)), f"Natija: {_a.sorov('GET', '/m/7')}"
assert _a.sorov("GET", "/m/abc") == (422, None), "int ga aylanmasa, 422."
assert _a.sorov("POST", "/m") == (200, "yaratildi") and _a.sorov("GET", "/m") == (200, []), "Bir yo'lda ikki metod ishlashi kerak."
assert _a.sorov("DELETE", "/m") == (405, None), "Yo'l bor, metod yo'q: 405."
assert _a.sorov("GET", "/yoq") == (404, None) and _a.sorov("GET", "/m/7/x") == (404, None), "Mos yo'l yo'q: 404."
assert _a.sorov("GET", "/f/ali/b/3") == (200, ("ali", 3)), "Bir nechta parametr nomi bo'yicha uzatilsin, izohsizi matn bo'lib qolsin."
assert _m(5) == ("m", 5), "Dekorator funksiyaning o'zini qaytarsin."
--- solution
import inspect

class Ilova:
    def __init__(self):
        self.yollar = []

    def yol(self, metod, andoza):
        def oram(f):
            self.yollar.append((metod, andoza.split("/"), f))
            return f
        return oram

    @staticmethod
    def moslik(andoza, qismlar):
        if len(andoza) != len(qismlar):
            return None
        topilgan = {}
        for a, q in zip(andoza, qismlar):
            if a.startswith("{"):
                topilgan[a[1:-1]] = q
            elif a != q:
                return None
        return topilgan

    def sorov(self, metod, yol):
        yol_bor = False
        for m, andoza, f in self.yollar:
            arg = self.moslik(andoza, yol.split("/"))
            if arg is None:
                continue
            yol_bor = True
            if m != metod:
                continue
            for nom, p in inspect.signature(f).parameters.items():
                if p.annotation is int:
                    try:
                        arg[nom] = int(arg[nom])
                    except ValueError:
                        return 422, None
            return 200, f(**arg)
        return (405 if yol_bor else 404), None

app = Ilova()

@app.yol("GET", "/mahsulot/{mid}")
def mahsulot(mid: int):
    return {"id": mid}

print(app.sorov("GET", "/mahsulot/7"))
print(app.sorov("GET", "/mahsulot/abc"))
print(app.sorov("POST", "/mahsulot/7"), app.sorov("GET", "/yoq"))
--- hints
- Andoza va yo'lni "/" bo'yicha bo'lib, qismma-qism solishtiring.
- inspect.signature(f).parameters[nom].annotation is int
- Yo'l mos, metod mos emas holatni eslab qoling va qidirishni davom ettiring.
--- expected
(200, {'id': 7})
(422, None)
(405, None) (404, None)
