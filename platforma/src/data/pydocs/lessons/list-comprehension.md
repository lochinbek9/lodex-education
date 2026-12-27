**List comprehension** mavjud ketma-ketlikdan yangi ro'yxatni bitta ifoda bilan yasaydi. Avval oddiy yo'lni ko'raylik:

```python run
gap = "tez yurar robot chiziqdan chiqmaydi"

uzunliklar = []
for soz in gap.split():
    uzunliklar.append(len(soz))
print(uzunliklar)
```

Xuddi shuning o'zi bir satrda:

```python run
gap = "tez yurar robot chiziqdan chiqmaydi"
print([len(soz) for soz in gap.split()])
```

Tuzilishi: `[ifoda for element in ketma_ketlik]`. O'ngdan o'qing: "gapdagi har bir so'z uchun uzunligini ol".

## Shart bilan saralash

Oxiriga `if` qo'shilsa, faqat shartga mos elementlar olinadi:

```python run
sonlar = [5, -3, 12, 0, -8, 7]
print([n for n in sonlar if n > 0])
print([n ** 2 for n in sonlar if n % 2 == 0])
```

## Ikki xil qiymat

`if ... else` kerak bo'lsa, u ifodaning **boshiga** yoziladi. Bu saralash emas, almashtirish:

```python run
sonlar = [5, -3, 12]
print(["musbat" if n > 0 else "manfiy" for n in sonlar])
```

## Ichma-ich sikl

```python run
jadval = [[1, 2], [3, 4], [5, 6]]
print([n for qator in jadval for n in qator])
print([(x, y) for x in "AB" for y in (1, 2)])
```

## Lug'at va to'plam uchun

```python run
sozlar = ["robot", "motor", "sensor", "robot"]
print({s: len(s) for s in sozlar})      # lug'at
print(sorted({s[0] for s in sozlar}))   # to'plam: takrorlar yo'qoladi
```

> Ifoda bir satrga sig'masa yoki tushunish qiyinlashsa, oddiy `for` yozing. Qisqa kod emas, **tushunarli** kod yaxshi.
--- task
Bitta list comprehension bilan `yangi` ro'yxatini yarating: `sonlar` dagi faqat **musbat** sonlar, har biri `int` ga aylantirilgan holda.
--- starter
sonlar = [34.6, -203.4, 44.9, 68.3, -12.2, 44.6, 12.7]

yangi = []
print(yangi)
--- checks
import ast as _a
assert yangi == [34, 44, 68, 44, 12], f"Hozirgi natija: {yangi}. Musbat sonlarning butun qismi kerak."
assert any(isinstance(n, _a.ListComp) for n in _a.walk(_a.parse(_src))), "List comprehension ishlating: [... for ... in ...]"
--- solution
sonlar = [34.6, -203.4, 44.9, 68.3, -12.2, 44.6, 12.7]

yangi = [int(n) for n in sonlar if n > 0]
print(yangi)
--- hints
- Tuzilishi: [ifoda for n in sonlar if shart]
- Ifoda int(n), shart n > 0.
--- expected
[34, 44, 68, 44, 12]
