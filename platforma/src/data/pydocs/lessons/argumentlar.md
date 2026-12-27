Ba'zi funksiyalarga nechta qiymat kelishini oldindan bilmaysiz. Masalan, `print()` xohlagancha argument oladi. O'z funksiyangizni ham shunday yozish mumkin.

## *args

Nom oldidagi `*` ortiqcha argumentlarni **tuple** qilib yig'adi:

```python run
def yigindi(*sonlar):
    print("keldi:", sonlar)
    return sum(sonlar)

print(yigindi(1, 2))
print(yigindi(4, 5, 6, 7))
print(yigindi())
```

Oldin majburiy argumentlar, keyin `*args` yoziladi:

```python run
def royxat(birinchi, ikkinchi, *qolgani):
    print("1:", birinchi)
    print("2:", ikkinchi)
    print("qolgani:", list(qolgani))

royxat("olma", "nok", "uzum", "anor")
```

## **kwargs

`**` nomi bilan berilgan argumentlarni **lug'at** qilib yig'adi:

```python run
def profil(ism, **malumot):
    print(ism)
    for kalit, qiymat in malumot.items():
        print(f"  {kalit}: {qiymat}")

profil("Laylo", yosh=14, shahar="Samarqand")
```

`args` va `kwargs` — shunchaki odat bo'lgan nomlar. Muhimi `*` va `**` belgilari.

## Teskari yo'l: ochib berish

Chaqirish paytida `*` ro'yxatni, `**` lug'atni alohida argumentlarga ochadi:

```python run
def hajm(a, b, c):
    return a * b * c

olchamlar = [2, 3, 4]
print(hajm(*olchamlar))

sozlama = {"a": 5, "b": 2, "c": 1}
print(hajm(**sozlama))
```

Shu usul bilan ro'yxat va lug'atlarni ham birlashtirish mumkin:

```python run
print([0, *[1, 2], *"ab"])
standart = {"tezlik": 50, "rang": "oq"}
print({**standart, "rang": "qora"})
```

## Faqat nomi bilan

`*` dan keyingi argumentlarni faqat nomi bilan berish mumkin. Bu chaqiruvni tushunarli qiladi:

```python run error
def yurgiz(masofa, *, tezlik=50):
    print(f"{masofa} sm, tezlik {tezlik}")

yurgiz(30, tezlik=80)
yurgiz(30, 80)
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
