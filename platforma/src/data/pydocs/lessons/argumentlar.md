Odatda funksiya parametrlari soni ta'rifda qat'iy belgilanadi. Lekin `print()`, `max()`, `dict()` istalgancha argument oladi. Bu darsda shunday funksiyalarni yozish va argumentlarni uzatish qoidalarini to'liq ko'ramiz.

## *args: ortiqcha o'rinli argumentlar

Nom oldidagi `*` qolgan o'rinli argumentlarni **tuple** qilib yig'adi:

```python run
def foo(birinchi, ikkinchi, uchinchi, *qolgani):
    print("Birinchi:", birinchi)
    print("Ikkinchi:", ikkinchi)
    print("Uchinchi:", uchinchi)
    print("Qolgani: ", list(qolgani))

foo(1, 2, 3, 4, 5)
foo(1, 2, 3)
```

```python run
def geometrik_ortacha(*sonlar):
    if not sonlar:
        raise ValueError("kamida bitta son kerak")
    k = 1
    for s in sonlar:
        k *= s
    return k ** (1 / len(sonlar))

print(round(geometrik_ortacha(2, 8), 4), round(geometrik_ortacha(1, 3, 9), 4))
```

## **kwargs: ortiqcha nomli argumentlar

`**` nomi bilan berilgan, lekin ta'rifda bo'lmagan argumentlarni **lug'at** qilib yig'adi:

```python run
def bar(birinchi, ikkinchi, uchinchi, **sozlama):
    if sozlama.get("amal") == "yigindi":
        print("Yig'indi:", birinchi + ikkinchi + uchinchi)
    if sozlama.get("qaytar") == "birinchi":
        return birinchi

print("Natija:", bar(1, 2, 3, amal="yigindi", qaytar="birinchi"))
```

`args` va `kwargs` nomlari — odat, muhimi `*` va `**`.

> `**kwargs` imlo xatosini yashiradi: `amla="yigindi"` deb yozilsa, funksiya jimgina hech narsa qilmaydi. Parametrlar oldindan ma'lum bo'lsa, ularni ochiq yozing.

## Chaqiruvda ochib berish

Teskari yo'nalishda `*` ketma-ketlikni, `**` lug'atni alohida argumentlarga ochadi:

```python run
def ulan(host, port, timeout=30):
    return f"{host}:{port} ({timeout}s)"

manzil = ("db.local", 5432)
sozlama = {"timeout": 5}
print(ulan(*manzil, **sozlama))
print(max(*[3, 8], 5))
print(list(zip(*[(1, "a"), (2, "b"), (3, "c")])))      # ustunlarga ajratish
```

Xuddi shu yozuv to'plam yaratishda ham ishlaydi:

```python run
print([0, *range(1, 4), *"ab"])
print({**{"til": "uz", "hajm": 12}, "hajm": 14})
```

## Faqat nomli va faqat o'rinli parametrlar

`*` dan keyingi parametrlar **faqat nomi** bilan beriladi. Mantiqiy bayroqlar uchun bu tavsiya etiladi: `nusxala(a, b, True)` dan nima ekani bilinmaydi.

`/` dan oldingilari esa **faqat o'rni** bilan beriladi (Python 3.8). Kutubxona muallifi bunday parametr nomini keyin bemalol o'zgartira oladi:

```python run error
def nusxala(manba, joy, /, *, ustidan_yoz=False):
    return f"{manba} -> {joy}, ustidan_yoz={ustidan_yoz}"

print(nusxala("a.txt", "b.txt", ustidan_yoz=True))
print(nusxala("a.txt", "b.txt", True))
```

## To'liq tartib

Ta'rifda parametrlar shu tartibda keladi:

`def f(faqat_orinli, /, oddiy, standart=1, *args, faqat_nomli, **kwargs)`

```python run
def f(a, /, b, c=10, *args, d, **kwargs):
    return a, b, c, args, d, kwargs

print(f(1, 2, d=4))
print(f(1, 2, 3, 5, 6, d=4, e=7))
```

## Argumentlarni o'zgarishsiz uzatish

`*args, **kwargs` ning eng muhim qo'llanishi — boshqa funksiyani **o'rash**. O'rovchi uning parametrlarini bilishi shart emas. [Dekoratorlar](/python/dekoratorlar) shunga asoslangan:

```python run
import time

def vaqt_olch(funksiya, *args, **kwargs):
    t = time.perf_counter()
    natija = funksiya(*args, **kwargs)
    return natija, time.perf_counter() - t

natija, sekund = vaqt_olch(sorted, [3, 1, 2], reverse=True)
print(natija, sekund < 1)
```

## Ko'p uchraydigan xatolar

```python run
def f(a, b=0):
    return a + b

for chaqiruv in ["f()", "f(1, 2, 3)", "f(1, a=2)", "f(1, x=2)"]:
    try:
        eval(chaqiruv)
    except TypeError as xato:
        print(f"{chaqiruv:<12} {xato}")
```
--- task
Ikki funksiyani yozing:

- `ortiqcha_soni(a, b, c, *args)` — uchtadan ortiq berilgan argumentlar **sonini** qaytaradi;
- `yettimi(a, b, c, **kwargs)` — nomli argumentlar ichida `sehrli_son` qiymati 7 bo'lsa `True`, aks holda `False` qaytaradi.
--- starter
def ortiqcha_soni(a, b, c):
    pass

def yettimi(a, b, c):
    pass

# Tekshirish uchun: bu qismga tegmang
if __name__ == "__main__":
    try:
        print(ortiqcha_soni(1, 2, 3, 4), ortiqcha_soni(1, 2, 3, 4, 5))
        print(yettimi(1, 2, 3, sehrli_son=6), yettimi(1, 2, 3, sehrli_son=7))
    except TypeError as xato:
        print("Hali tayyor emas:", xato)
--- checks
try:
    _a = [ortiqcha_soni(1, 2, 3), ortiqcha_soni(1, 2, 3, 4), ortiqcha_soni(1, 2, 3, 4, 5)]
except TypeError:
    raise AssertionError("ortiqcha_soni 3 tadan ko'p argument qabul qilishi kerak: *args qo'shing.")
assert _a == [0, 1, 2], f"ortiqcha_soni natijalari 0, 1, 2 bo'lishi kerak, hozir {_a}."
try:
    _b = [yettimi(1, 2, 3, sehrli_son=6), yettimi(1, 2, 3, sehrli_son=7), yettimi(1, 2, 3)]
except TypeError:
    raise AssertionError("yettimi nomli argumentlarni qabul qilishi kerak: **kwargs qo'shing.")
except KeyError:
    raise AssertionError("sehrli_son berilmasa ham xato chiqmasin: kwargs.get() ishlating.")
assert _b == [False, True, False], f"yettimi natijalari False, True, False bo'lishi kerak, hozir {_b}."
--- solution
def ortiqcha_soni(a, b, c, *args):
    return len(args)

def yettimi(a, b, c, **kwargs):
    return kwargs.get("sehrli_son") == 7

if __name__ == "__main__":
    try:
        print(ortiqcha_soni(1, 2, 3, 4), ortiqcha_soni(1, 2, 3, 4, 5))
        print(yettimi(1, 2, 3, sehrli_son=6), yettimi(1, 2, 3, sehrli_son=7))
    except TypeError as xato:
        print("Hali tayyor emas:", xato)
--- hints
- args — tuple, uning uzunligi: len(args)
- kwargs — lug'at: kwargs.get("sehrli_son") == 7
--- expected
1 2
False True
--- task
`sorov(jadval, *ustunlar, tartib=None, limit=None, **shartlar)` — SQL matni va parametrlarni qaytaradigan funksiya:

```
sorov("xodim", "ism", "yosh", tartib="ism", limit=5, bolim="IT", faol=1)
→ ("SELECT ism, yosh FROM xodim WHERE bolim = ? AND faol = ? ORDER BY ism LIMIT 5", ["IT", 1])
```

Ustun berilmasa `*`. Shart, tartib yoki limit bo'lmasa, tegishli qism chiqmaydi. Shart **qiymatlari** matnga hech qachon qo'shilmasin.
--- starter
def sorov(jadval, *ustunlar, tartib=None, limit=None, **shartlar):
    return f"SELECT * FROM {jadval}", []

print(sorov("xodim", "ism", "yosh", tartib="ism", limit=5, bolim="IT", faol=1))
print(sorov("xodim"))
--- checks
_r = sorov("xodim", "ism", "yosh", tartib="ism", limit=5, bolim="IT", faol=1)
assert _r == ("SELECT ism, yosh FROM xodim WHERE bolim = ? AND faol = ? ORDER BY ism LIMIT 5", ["IT", 1]), f"Natija: {_r}"
assert sorov("x") == ("SELECT * FROM x", []), f"Ustunsiz va shartsiz: {sorov('x')}"
assert sorov("x", "a", id=3) == ("SELECT a FROM x WHERE id = ?", [3]), f"Natija: {sorov('x', 'a', id=3)}"
assert sorov("x", limit=0) == ("SELECT * FROM x LIMIT 0", []), "limit=0 ham berilgan qiymat: is not None bilan tekshiring."
assert sorov("x", ism="' OR 1=1")[0] == "SELECT * FROM x WHERE ism = ?", "Qiymat SQL matniga tushmasin."
--- solution
def sorov(jadval, *ustunlar, tartib=None, limit=None, **shartlar):
    sql = f"SELECT {', '.join(ustunlar) or '*'} FROM {jadval}"
    if shartlar:
        sql += " WHERE " + " AND ".join(f"{k} = ?" for k in shartlar)
    if tartib is not None:
        sql += f" ORDER BY {tartib}"
    if limit is not None:
        sql += f" LIMIT {limit}"
    return sql, list(shartlar.values())

print(sorov("xodim", "ism", "yosh", tartib="ism", limit=5, bolim="IT", faol=1))
print(sorov("xodim"))
--- hints
- ustunlar — tuple, shartlar — lug'at. Lug'at tartibi chaqiruvdagi tartib bilan bir xil.
- limit=0 yolg'on qiymat, lekin berilgan.
--- expected
('SELECT ism, yosh FROM xodim WHERE bolim = ? AND faol = ? ORDER BY ism LIMIT 5', ['IT', 1])
('SELECT * FROM xodim', [])
