**Introspeksiya** — dastur ishlab turganda obyektning turi, atributlari va hujjatini o'rganish. Notanish kutubxona bilan ishlaganda bu birinchi yordamchi.

| Funksiya | Nimani ko'rsatadi |
| --- | --- |
| `help(x)` | hujjat |
| `dir(x)` | barcha atribut va metodlar nomi |
| `type(x)` | obyekt turi |
| `id(x)` | obyektning o'ziga xos raqami |
| `isinstance(x, T)` | x shu turdanmi |
| `hasattr(x, "nom")` | bunday atribut bormi |
| `getattr(x, "nom")` | atribut qiymati |
| `callable(x)` | uni chaqirib bo'ladimi |

```python run
s = "salom"
print(type(s))
print([n for n in dir(s) if n.startswith("is")][:4])
print(hasattr(s, "upper"), hasattr(s, "append"))
print(callable(len), callable(5))
```

`dir()` natijasidagi `__init__` kabi nomlar — Python'ning maxsus metodlari. O'zingizga kerakli nomlarni ko'rish uchun ularni saralab tashlang:

```python run
print([n for n in dir([]) if not n.startswith("_")])
```

## Atributga nomi bilan murojaat

Atribut nomi matn ko'rinishida kelsa, `getattr` va `setattr` ishlatiladi:

```python run
class Robot:
    def __init__(self):
        self.tezlik = 50

    def oldinga(self):
        return "oldinga ketdi"

r = Robot()
print(getattr(r, "tezlik"))
print(getattr(r, "rang", "yo'q"))     # standart qiymat
setattr(r, "tezlik", 80)
print(vars(r))                        # obyekt ma'lumotlari

buyruq = "oldinga"
print(getattr(r, buyruq)())           # nomi bo'yicha metod chaqirish
```

## Funksiya haqida ma'lumot

`inspect` moduli funksiyaning argumentlari va hujjatini ko'rsatadi:

```python run
import inspect

def yurgiz(masofa, tezlik=50):
    """Robotni berilgan masofaga yurgizadi."""

print(yurgiz.__name__)
print(yurgiz.__doc__)
print(inspect.signature(yurgiz))
for nom, p in inspect.signature(yurgiz).parameters.items():
    print(nom, "majburiy" if p.default is p.empty else f"standart: {p.default}")
```

> `type(x) == int` o'rniga `isinstance(x, int)` yozing: u meros olgan klasslarni ham hisobga oladi.
--- task
`Transport` obyektining nomi `_` bilan **boshlanmaydigan** barcha atribut va metodlarini `ochiq` ro'yxatiga yig'ing va chiqaring.
--- starter
class Transport:
    def __init__(self):
        self.nom = "Avtobus"
        self.tezlik = 60

    def yur(self):
        return "yurdi"

    def toxta(self):
        return "to'xtadi"

t = Transport()
ochiq = []

print(ochiq)
--- checks
assert sorted(ochiq) == ["nom", "tezlik", "toxta", "yur"], f"Hozirgi natija: {ochiq}. dir(t) dan _ bilan boshlanmaydiganlarini oling."
assert "dir(" in _src, "Nomlarni qo'lda yozmang, dir() ishlating."
--- solution
class Transport:
    def __init__(self):
        self.nom = "Avtobus"
        self.tezlik = 60

    def yur(self):
        return "yurdi"

    def toxta(self):
        return "to'xtadi"

t = Transport()
ochiq = [n for n in dir(t) if not n.startswith("_")]

print(ochiq)
--- hints
- dir(t) hamma nomlarni beradi.
- not n.startswith("_") sharti bilan saralang.
--- expected
['nom', 'tezlik', 'toxta', 'yur']
