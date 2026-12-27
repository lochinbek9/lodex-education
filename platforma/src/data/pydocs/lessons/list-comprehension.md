**List comprehension** (ro'yxat ifodasi) mavjud ketma-ketlikdan yangi ro'yxatni bitta ifodada yaratadi. Vazifa: gapdagi har bir so'z uzunligini topish, lekin "the" so'zini hisobga olmaslik. Sikl bilan:

```python run
gap = "the quick brown fox jumps over the lazy dog"

uzunliklar = []
for soz in gap.split():
    if soz != "the":
        uzunliklar.append(len(soz))
print(uzunliklar)
```

Ro'yxat ifodasi bilan:

```python run
gap = "the quick brown fox jumps over the lazy dog"
print([len(soz) for soz in gap.split() if soz != "the"])
```

## Tuzilishi

`[ifoda for element in manba if shart]`

Bajarilish tartibi yozilish tartibidan farq qiladi: avval `for`, keyin `if`, oxirida ifoda. Matematikadagi to'plam yozuviga o'xshaydi: {x² | x ∈ S, x > 0}.

```python run
sonlar = [5, -3, 12, 0, -8, 7]
print([n ** 2 for n in sonlar if n > 0])
print([n for n in sonlar if n % 2 == 0 if n > 0])    # ikki if: and bilan teng
```

## Saralash va almashtirish farqi

Oxiridagi `if` elementni **tashlab yuboradi**, uning `else` qismi bo'lmaydi. Boshidagi `a if shart else b` esa qiymatni **tanlaydi**, elementlar soni o'zgarmaydi:

```python run
sonlar = [5, -3, 12]
print([n for n in sonlar if n > 0])
print([n if n > 0 else 0 for n in sonlar])
```

## Ichma-ich for

Bir nechta `for` ichma-ich sikl bilan bir xil tartibda, chapdan o'ngga o'qiladi:

```python run
jadval = [[1, 2, 3], [4, 5, 6]]
print([n for qator in jadval for n in qator])                     # yoyish
print([[qator[i] for qator in jadval] for i in range(3)])         # transponirlash
print([(x, y) for x in range(3) for y in range(3) if x < y])
```

Birinchisida ikki `for` bitta ro'yxat yasaydi, ikkinchisida esa ifodaning o'zi — boshqa ro'yxat ifodasi.

## Lug'at, to'plam va generator

```python run
sozlar = ["python", "java", "go", "rust", "java"]
print({s: len(s) for s in sozlar})
print(sorted({len(s) for s in sozlar}))
print(sum(len(s) for s in sozlar))          # generator: ro'yxat yaratilmaydi
print(any(len(s) > 5 for s in sozlar))      # birinchi topilganda to'xtaydi
```

Natija darhol `sum`, `max`, `any`, `join` ga berilsa, kvadrat qavs yozmang: oraliq ro'yxat ortiqcha xotira oladi.

## Ko'rinish sohasi

Sikl o'zgaruvchisi ifoda ichida qoladi, tashqaridagi shu nomli o'zgaruvchi buzilmaydi:

```python run
n = "tashqi"
kvadratlar = [n * n for n in range(4)]
print(kvadratlar, n)
```

## Hisobni takrorlamaslik

Ifoda ham shartda, ham natijada kerak bo'lsa, `:=` uni bir marta hisoblaydi:

```python run
import math

qiymatlar = [4, -1, 9, 2]
print([round(k, 2) for q in qiymatlar if q >= 0 and (k := math.sqrt(q)) > 1.5])
```

## Qachon ishlatmaslik kerak

- **Yon ta'sir uchun**: `[print(x) for x in a]` keraksiz `None` ro'yxatini yaratadi. Oddiy `for` yozing.
- Ikkitadan ortiq `for` yoki uzun shart bo'lsa.
- Xatoni ushlash kerak bo'lsa: ifoda ichida `try` yozib bo'lmaydi.

Ro'yxat ifodasi `append` li sikldan odatda biroz tezroq, lekin uni tanlashning asosiy sababi tezlik emas, **niyatning aniqligi**: o'quvchi yangi ro'yxat yaratilayotganini darhol ko'radi.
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
--- task
Har birini **bitta ifoda** bilan yozing (`for` sikl blokisiz):

- `transp` — `matritsa` ning transponirlangani (ro'yxatlar ro'yxati);
- `tekis` — barcha elementlar bitta ro'yxatda;
- `indeks` — `{bosh harf: [so'zlar]}` lug'ati, kalitlar alifbo tartibida;
- `juftlar` — `a < b` va `a + b` juft bo'lgan `(a, b)` lar, `sonlar` dan.
--- starter
matritsa = [[1, 2, 3], [4, 5, 6]]
sozlar = ["olma", "nok", "anor", "olcha"]
sonlar = [1, 2, 3, 4]

transp = []
tekis = []
indeks = {}
juftlar = []

print(transp, tekis, indeks, juftlar, sep="\n")
--- checks
assert transp == [[1, 4], [2, 5], [3, 6]], f"transp: {transp}"
assert tekis == [1, 2, 3, 4, 5, 6], f"tekis: {tekis}"
assert indeks == {"a": ["anor"], "n": ["nok"], "o": ["olma", "olcha"]} and list(indeks) == ["a", "n", "o"], f"indeks: {indeks}"
assert juftlar == [(1, 3), (2, 4)], f"juftlar: {juftlar}"
import ast as _a
assert not any(isinstance(x, (_a.For, _a.While)) for x in _a.walk(_a.parse(_src))), "Sikl bloklarisiz, ifodalar bilan yozing."
assert sum(isinstance(x, (_a.ListComp, _a.DictComp)) for x in _a.walk(_a.parse(_src))) >= 4, "To'rtalasi ham comprehension bo'lsin, tayyor natijani qo'lda yozmang."
--- solution
matritsa = [[1, 2, 3], [4, 5, 6]]
sozlar = ["olma", "nok", "anor", "olcha"]
sonlar = [1, 2, 3, 4]

transp = [[q[i] for q in matritsa] for i in range(len(matritsa[0]))]
tekis = [x for q in matritsa for x in q]
indeks = {h: [s for s in sozlar if s[0] == h] for h in sorted({s[0] for s in sozlar})}
juftlar = [(a, b) for a in sonlar for b in sonlar if a < b and (a + b) % 2 == 0]

print(transp, tekis, indeks, juftlar, sep="\n")
--- hints
- Ichma-ich for lar oddiy sikldagi tartibda yoziladi: avval tashqisi.
- Bosh harflar to'plami: {s[0] for s in sozlar}
--- expected
[[1, 4], [2, 5], [3, 6]]
[1, 2, 3, 4, 5, 6]
{'a': ['anor'], 'n': ['nok'], 'o': ['olma', 'olcha']}
[(1, 3), (2, 4)]
