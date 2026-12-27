Kod bir marta yoziladi, o'nlab marta o'qiladi. Kod ko'rigida (code review) sizni aynan o'qilishi bo'yicha baholashadi. Bu darsda amaliy qoidalar va ularning **sabablari**.

## Nomlar

| Yomon | Yaxshi | Sababi |
| --- | --- | --- |
| `d` | `kunlar_soni` | izoh kerak emas |
| `data2` | `faol_mijozlar` | nimaligi aytilgan |
| `flag` | `tolangan` | mantiqiy qiymat savolga javob beradi |
| `process()` | `chek_yubor()` | fe'l va obyekt |

Nom topish qiyin bo'lsa, ko'pincha funksiya bir nechta ish qilyapti.

## Funksiyalar

Bitta funksiya — bitta ish, bitta **abstraksiya darajasi**. Ichma-ich shartlar o'rniga erta qaytish:

```python run
def chegirma_yomon(mijoz):
    if mijoz is not None:
        if mijoz["faol"]:
            if mijoz["xarid"] > 10:
                return 15
            else:
                return 5
        else:
            return 0
    else:
        return 0

def chegirma(mijoz):
    if mijoz is None or not mijoz["faol"]:
        return 0
    return 15 if mijoz["xarid"] > 10 else 5

sinov = [None, {"faol": False, "xarid": 50}, {"faol": True, "xarid": 3}, {"faol": True, "xarid": 11}]
print([chegirma(m) for m in sinov] == [chegirma_yomon(m) for m in sinov])
```

Mantiqiy argument (`yubor(xat, True)`) chaqirilgan joyda o'qilmaydi. Nomli qiling: `def yubor(xat, *, shoshilinch=False)`.

## Hisob va ta'sirni ajrating

**Sof funksiya** faqat argumentlarga bog'liq va tashqarini o'zgartirmaydi. Uni sinash oson. Fayl, tarmoq va chop etishni chekkaga suring:

```python run
def hisobot_matni(sotuvlar):                      # sof: sinash oson
    jami = sum(sotuvlar.values())
    satrlar = [f"{n}: {s} ({s / jami:.0%})" for n, s in sorted(sotuvlar.items())]
    return "\n".join(satrlar)

print(hisobot_matni({"daftar": 30, "qalam": 70}))     # ta'sir faqat shu yerda
```

## Izohlar

Izoh **nega** ekanini aytsin, **nima** ekanini kod aytadi:

```python
i += 1                     # yomon: i ni oshiramiz
time.sleep(1)              # yaxshi: xizmat sekundiga 1 ta so'rovga ruxsat beradi
```

Ochiq funksiyalarga docstring yozing: nima qaytaradi, qachon xato beradi.

## SOLID, qisqacha

| Tamoyil | Ma'nosi |
| --- | --- |
| **S** — yagona vazifa | klassning o'zgarishiga bitta sabab |
| **O** — ochiq/yopiq | yangi tur qo'shish eski kodni o'zgartirmasin |
| **L** — Liskov | quyi klass ota o'rnida buzilmay ishlasin |
| **I** — tor interfeys | keraksiz metodlarni talab qilmang |
| **D** — teskari bog'liqlik | aniq klassga emas, interfeysga tayaning |

Ochiq/yopiq tamoyili amalda. Yangi to'lov turi uchun `if` zanjiriga tegish shart emas:

```python run
def karta(summa): return summa * 101 // 100
def naqd(summa): return summa
def bolib(summa): return summa * 110 // 100

TOLOV = {"karta": karta, "naqd": naqd, "bo'lib": bolib}

def hisobla(tur, summa):
    if tur not in TOLOV:
        raise ValueError(f"noma'lum to'lov turi: {tur}")
    return TOLOV[tur](summa)

print(hisobla("karta", 1000), hisobla("bo'lib", 1000))
```

Bu — **strategiya** naqshi. Python'da funksiyalar obyekt bo'lgani uchun ko'p naqsh bitta lug'at yoki dekoratorga aylanadi.

## Ko'p uchraydigan naqshlar

- **Fabrika**: qaysi klassni yaratishni bitta funksiya hal qiladi.
- **Adapter**: begona interfeysni o'zingizga moslaydi. Tashqi kutubxonani bevosita ishlatmang, o'z qobig'ingiz orqali ishlating.
- **Kuzatuvchi**: hodisa yuz berganda ro'yxatdan o'tganlar chaqiriladi.
- **Repozitoriy**: saqlash tafsilotini mantiqdan yashiradi.

```python run
class Hodisalar:
    def __init__(self):
        self._t = {}
    def tingla(self, nom, f):
        self._t.setdefault(nom, []).append(f)
    def xabar(self, nom, *a):
        for f in self._t.get(nom, []):
            f(*a)

h = Hodisalar()
h.tingla("sotildi", lambda n: print("chek:", n))
h.tingla("sotildi", lambda n: print("ombor:", n))
h.xabar("sotildi", "daftar")
```

**Singleton** Python'da deyarli kerak emas: modulning o'zi bir marta yuklanadi.

## Yomon hidlar

- 50 satrdan uzun funksiya, 5 tadan ko'p parametr;
- nusxalangan bo'laklar (ikki marta — chidasa bo'ladi, uchinchisida ajrating);
- "sehrli" sonlar: `if holat == 3`;
- `except Exception: pass`;
- "balki keyin kerak bo'lar" deb yozilgan umumlashtirish. **YAGNI**: hozir kerak bo'lmasa, yozmang.

## Refaktoring

Xatti-harakatni o'zgartirmay, tuzilishni yaxshilash. Tartib: avval **test** yozing, kichik qadam qiling, testni ishga tushiring, commit qiling. Refaktoring va yangi imkoniyatni bitta commit'ga aralashtirmang.
--- task
`yetkazish(buyurtma)` funksiyasini refaktoring qiling: `if/elif` zanjiri o'rniga har bir tur ro'yxatdan o'tadigan `tur(nom)` **dekoratorini** yozing.

- `@tur("kuryer")` funksiyani `TURLAR` lug'atiga qo'shadi va o'zini qaytaradi;
- `yetkazish` turini `TURLAR` dan topadi, yo'q bo'lsa `ValueError`: `noma'lum tur: dron`;
- narxlar o'zgarmasin. Yangi tur qo'shish uchun `yetkazish` ga tegilmasin.
--- starter
TURLAR = {}

def yetkazish(buyurtma):
    if buyurtma["tur"] == "kuryer":
        return 20000 + buyurtma["kg"] * 1000
    elif buyurtma["tur"] == "pochta":
        return 8000 + buyurtma["kg"] * 500
    elif buyurtma["tur"] == "olib ketish":
        return 0

print(yetkazish({"tur": "kuryer", "kg": 3}), yetkazish({"tur": "pochta", "kg": 3}))
--- checks
assert "elif" not in _src, "if/elif zanjirini olib tashlang."
assert callable(globals().get("tur")), "tur(nom) dekoratorini yozing."
assert [yetkazish({"tur": t, "kg": 3}) for t in ("kuryer", "pochta", "olib ketish")] == [23000, 9500, 0], "Narxlar o'zgarmasligi kerak."
@tur("dron")
def _dron(b): return 50000 + b["kg"]
assert callable(_dron), "Dekorator funksiyaning o'zini qaytarsin."
assert yetkazish({"tur": "dron", "kg": 2}) == 50002, "Yangi tur yetkazish o'zgarmasdan ishlashi kerak."
del TURLAR["dron"]
try:
    yetkazish({"tur": "dron", "kg": 1}); _x = None
except ValueError as e: _x = str(e)
assert _x == "noma'lum tur: dron", f"Noma'lum turda ValueError kerak, xabar: {_x}"
--- solution
TURLAR = {}

def tur(nom):
    def ruyxatga(f):
        TURLAR[nom] = f
        return f
    return ruyxatga

@tur("kuryer")
def kuryer(b):
    return 20000 + b["kg"] * 1000

@tur("pochta")
def pochta(b):
    return 8000 + b["kg"] * 500

@tur("olib ketish")
def olib_ketish(b):
    return 0

def yetkazish(buyurtma):
    nom = buyurtma["tur"]
    if nom not in TURLAR:
        raise ValueError(f"noma'lum tur: {nom}")
    return TURLAR[nom](buyurtma)

print(yetkazish({"tur": "kuryer", "kg": 3}), yetkazish({"tur": "pochta", "kg": 3}))
--- hints
- Argumentli dekorator: tur(nom) ichki funksiyani qaytaradi, u esa f ni lug'atga yozib, f ni qaytaradi.
--- expected
23000 9500
