**Funksiya** — nom berilgan kod bo'lagi. Uni bir marta yozib, xohlagancha chaqirish mumkin. Funksiyalar kodni takrorlashdan qutqaradi va uni tushunarli qiladi.

```python run
def salom_ber():
    print("Salom!")
    print("Darsga xush kelibsiz")

salom_ber()
salom_ber()
```

`def` funksiyani faqat **yaratadi**. Ichidagi kod chaqirilganda, ya'ni nomidan keyin `()` qo'yilganda bajariladi.

## Argumentlar

```python run
def salomlash(ism, kun):
    print(f"Salom, {ism}! {kun} kuningiz yaxshi o'tsin.")

salomlash("Laylo", "Dushanba")
salomlash(kun="Juma", ism="Ali")    # nomi bilan berilsa, tartib muhim emas
```

Argumentga standart qiymat berish mumkin, unda uni yozmasa ham bo'ladi:

```python run
def daraja(asos, korsatkich=2):
    return asos ** korsatkich

print(daraja(5))
print(daraja(2, 10))
```

## return

`return` natijani chaqirgan joyga qaytaradi va funksiyani tugatadi. `print` esa faqat ekranga chiqaradi. Farqni ko'ring:

```python run
def yigindi(a, b):
    return a + b

natija = yigindi(3, 4)
print(natija * 10)

def chiqar(a, b):
    print(a + b)

bosh = chiqar(3, 4)
print(bosh)          # None: hech narsa qaytarilmagan
```

Bir nechta qiymat qaytarish ham mumkin:

```python run
def eng_chekka(sonlar):
    return min(sonlar), max(sonlar)

kichik, katta = eng_chekka([4, 9, 1, 7])
print(kichik, katta)
```

## Ko'rinish sohasi

Funksiya ichida yaratilgan o'zgaruvchi faqat o'sha yerda yashaydi:

```python run error
def hisobla():
    ichki = 42
    return ichki

print(hisobla())
print(ichki)
```

## Hujjat satri

Funksiyaning birinchi satriga yozilgan matn uning izohi bo'ladi. Uni `help()` ko'rsatadi:

```python run
def yuza(a, b):
    """To'g'ri to'rtburchak yuzini qaytaradi."""
    return a * b

help(yuza)
```
--- task
Uchta funksiyani to'ldiring:

- `foydalar()` — quyidagi to'rtta matndan iborat **ro'yxat** qaytaradi: `"Tartibli kod"`, `"O'qish oson"`, `"Qayta ishlatish"`, `"Ulashish oson"`;
- `gap_tuz(foyda)` — berilgan matn oxiriga `" — funksiyaning foydasi!"` qo'shib qaytaradi;
- `hammasini_chiqar()` — ikkala funksiyadan foydalanib, har bir gapni alohida satrda chiqaradi.
--- starter
def foydalar():
    return []

def gap_tuz(foyda):
    return ""

def hammasini_chiqar():
    pass

hammasini_chiqar()
--- checks
assert foydalar() == ["Tartibli kod", "O'qish oson", "Qayta ishlatish", "Ulashish oson"], "foydalar() to'rtta matnli ro'yxat qaytarishi kerak."
assert gap_tuz("X") == "X — funksiyaning foydasi!", f"gap_tuz('X') natijasi: {gap_tuz('X')}"
_l = [x.strip() for x in _out.strip().splitlines()]
assert _l == [f + " — funksiyaning foydasi!" for f in foydalar()], "hammasini_chiqar() to'rtta gapni chiqarishi kerak."
--- solution
def foydalar():
    return ["Tartibli kod", "O'qish oson", "Qayta ishlatish", "Ulashish oson"]

def gap_tuz(foyda):
    return foyda + " — funksiyaning foydasi!"

def hammasini_chiqar():
    for foyda in foydalar():
        print(gap_tuz(foyda))

hammasini_chiqar()
--- hints
- foydalar() ichida return ["...", "..."] yozing.
- hammasini_chiqar() ichida for foyda in foydalar(): sikli kerak.
--- expected
Tartibli kod — funksiyaning foydasi!
O'qish oson — funksiyaning foydasi!
Qayta ishlatish — funksiyaning foydasi!
Ulashish oson — funksiyaning foydasi!
