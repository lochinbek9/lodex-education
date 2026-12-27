Funksiya ichida yana funksiya yaratish va uni qaytarish mumkin. Ichki funksiya tashqi funksiyaning o'zgaruvchilarini **eslab qoladi**, hatto tashqi funksiya tugagan bo'lsa ham. Bu **yopilma** (closure) deyiladi.

```python run
def salomchi(soz):
    def salomla(ism):
        return f"{soz}, {ism}!"
    return salomla          # qavssiz: funksiyaning o'zi qaytadi

salom = salomchi("Salom")
assalom = salomchi("Assalomu alaykum")

print(salom("Ali"))
print(assalom("Ali"))
```

`salomchi` ikki marta chaqirildi va ikkita alohida funksiya chiqdi. Har biri o'z `soz` qiymatini saqlaydi:

```python run
def salomchi(soz):
    def salomla(ism):
        return f"{soz}, {ism}!"
    return salomla

f = salomchi("Xayr")
print(f.__closure__[0].cell_contents)     # eslab qolingan qiymat
```

## nonlocal

Ichki funksiya tashqi o'zgaruvchini o'qiy oladi. Uni **o'zgartirish** uchun esa `nonlocal` deb yozish kerak:

```python run
def hisoblagich():
    n = 0
    def oshir():
        nonlocal n
        n += 1
        return n
    return oshir

a = hisoblagich()
b = hisoblagich()
print(a(), a(), a())
print(b())                # b ning o'z sanog'i bor
```

`nonlocal` yozilmasa, Python `n` ni ichki funksiyaning yangi o'zgaruvchisi deb biladi va xato beradi:

```python run error
def hisoblagich():
    n = 0
    def oshir():
        n += 1
        return n
    return oshir

hisoblagich()()
```

## Sikldagi tuzoq

Yopilma qiymatni emas, **o'zgaruvchining o'zini** eslab qoladi. Shuning uchun quyidagi uchala funksiya ham oxirgi `i` ni ko'radi:

```python run
xato = [lambda: i for i in range(3)]
print([f() for f in xato])

togri = [lambda i=i: i for i in range(3)]    # qiymat shu paytda saqlanadi
print([f() for f in togri])
```

## Qachon kerak?

- Bitta metodli kichik klass o'rniga;
- sozlangan funksiya yasash uchun;
- **dekorator** yozish uchun: u keyingi mavzulardan birida.
--- task
`kopaytiruvchi(n)` funksiyasini yozing. U berilgan sonni `n` ga ko'paytiradigan **funksiya** qaytarsin.
--- starter
def kopaytiruvchi(n):
    return n

besh = kopaytiruvchi(5)
# Tayyor bo'lgach, izohni olib tashlang:
# print(besh(9))
# print(kopaytiruvchi(3)(7))
--- checks
assert callable(kopaytiruvchi(2)), "kopaytiruvchi funksiya qaytarishi kerak, son emas."
assert kopaytiruvchi(5)(9) == 45 and kopaytiruvchi(3)(7) == 21, "Qaytgan funksiya sonni n ga ko'paytirishi kerak."
_a, _b = kopaytiruvchi(2), kopaytiruvchi(10)
assert (_a(4), _b(4)) == (8, 40), "Har bir funksiya o'z n qiymatini saqlashi kerak."
assert _out.split() == ["45", "21"], "print satrlari oldidagi izoh belgisini olib tashlang."
--- solution
def kopaytiruvchi(n):
    def kopaytir(son):
        return son * n
    return kopaytir

besh = kopaytiruvchi(5)
print(besh(9))
print(kopaytiruvchi(3)(7))
--- hints
- Ichida def kopaytir(son): yarating, u son * n qaytarsin.
- Oxirida return kopaytir: qavssiz.
--- expected
45
21
