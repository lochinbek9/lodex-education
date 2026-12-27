**Obyekt** ma'lumot (atributlar) va amallarni (metodlar) birlashtiradi. **Klass** — obyekt yasaydigan qolip: bitta qolipdan istalgancha obyekt chiqadi.

```python run
class Robot:
    tur = "g'ildirakli"

    def salomlash(self):
        print("Men robotman")

r = Robot()          # qolipdan obyekt yasaldi
print(r.tur)         # atribut
r.salomlash()        # metod
```

`self` — metod chaqirilgan obyektning o'zi. `r.salomlash()` yozilganda Python `self` o'rniga `r` ni beradi.

## __init__: boshlang'ich qiymatlar

`__init__` obyekt yaratilganda o'zi ishga tushadi. Har bir obyekt o'z ma'lumotini `self` orqali saqlaydi:

```python run
class Robot:
    def __init__(self, nom, tezlik=50):
        self.nom = nom
        self.tezlik = tezlik

    def tezlash(self, qancha):
        self.tezlik += qancha

    def holat(self):
        return f"{self.nom}: tezligi {self.tezlik}"

a = Robot("Rover")
b = Robot("Sumo", 80)
a.tezlash(20)
print(a.holat())
print(b.holat())     # b o'zgarmadi: har birining ma'lumoti alohida
```

> Ro'yxat kabi o'zgaradigan qiymatni klass darajasida yozmang: u hamma obyektga umumiy bo'lib qoladi. Uni `__init__` ichida yarating.

## Obyektni chiroyli chiqarish

`__str__` metodi `print()` nima ko'rsatishini belgilaydi:

```python run
class Nuqta:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __str__(self):
        return f"({self.x}, {self.y})"

print(Nuqta(3, 4))
```

## Meros

Yangi klass mavjud klass imkoniyatlarini olib, ularni kengaytiradi. `super()` ota klassga murojaat qiladi:

```python run
class Robot:
    def __init__(self, nom):
        self.nom = nom

    def ish(self):
        return "turibdi"

class ChiziqRobot(Robot):
    def __init__(self, nom, sensor):
        super().__init__(nom)
        self.sensor = sensor

    def ish(self):
        return f"{self.sensor} bilan chiziqdan yurmoqda"

for r in [Robot("Oddiy"), ChiziqRobot("Tezkor", "rang sensori")]:
    print(r.nom, r.ish())
print(isinstance(r, Robot))
```
--- task
`Mashina` klassi tayyor. Undan ikkita obyekt yasang:

- `mashina1` — nomi `"Tez"`, rangi `"qizil"`, turi `"kabriolet"`, narxi `60000`;
- `mashina2` — nomi `"Sakra"`, rangi `"ko'k"`, turi `"furgon"`, narxi `10000`.
--- starter
class Mashina:
    def __init__(self, nom, rang, tur, narx):
        self.nom = nom
        self.rang = rang
        self.tur = tur
        self.narx = narx

    def tavsif(self):
        return f"{self.nom} — {self.rang} {self.tur}, narxi {self.narx} dollar."

# Kodni shu yerga yozing
mashina1 = None
mashina2 = None

if mashina1 and mashina2:
    print(mashina1.tavsif())
    print(mashina2.tavsif())
--- checks
assert isinstance(mashina1, Mashina) and isinstance(mashina2, Mashina), "Mashina(...) deb ikkita obyekt yarating."
assert mashina1.tavsif() == "Tez — qizil kabriolet, narxi 60000 dollar.", f"mashina1: {mashina1.tavsif()}"
assert mashina2.tavsif() == "Sakra — ko'k furgon, narxi 10000 dollar.", f"mashina2: {mashina2.tavsif()}"
--- solution
class Mashina:
    def __init__(self, nom, rang, tur, narx):
        self.nom = nom
        self.rang = rang
        self.tur = tur
        self.narx = narx

    def tavsif(self):
        return f"{self.nom} — {self.rang} {self.tur}, narxi {self.narx} dollar."

mashina1 = Mashina("Tez", "qizil", "kabriolet", 60000)
mashina2 = Mashina("Sakra", "ko'k", "furgon", 10000)

if mashina1 and mashina2:
    print(mashina1.tavsif())
    print(mashina2.tavsif())
--- hints
- Obyekt klass nomi va qavs bilan yasaladi: Mashina("Tez", ...)
- Argumentlar tartibi: nom, rang, tur, narx.
--- expected
Tez — qizil kabriolet, narxi 60000 dollar.
Sakra — ko'k furgon, narxi 10000 dollar.
