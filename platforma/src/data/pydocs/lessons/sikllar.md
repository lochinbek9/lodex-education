Sikl kod blokini takrorlaydi. `for` ketma-ketlik elementlari ustidan yuradi, `while` esa shart rost bo'lib turguncha ishlaydi.

## for

Python'dagi `for` hisoblagichli sikl emas, u **iteratsiya qilinadigan** har qanday obyekt bilan ishlaydi: ro'yxat, matn, lug'at, fayl, generator.

```python run
tub_sonlar = [2, 3, 5, 7]
for son in tub_sonlar:
    print(son, end=" ")
print()
for belgi in "Python":
    print(belgi, end="-")
```

Indeks bilan yurish (`for i in range(len(a))`) odatda ortiqcha: element to'g'ridan-to'g'ri olinadi.

## range()

`range(boshi, oxiri, qadam)` — oxirgi son kirmaydi. U sonlar ro'yxatini yaratmaydi, balki qiymatlarni so'ralganda hisoblaydi, shuning uchun `range(10**9)` ham xotirani to'ldirmaydi:

```python run
print(list(range(5)))
print(list(range(3, 6)))
print(list(range(3, 8, 2)))
print(list(range(10, 0, -3)))
print(10**8 in range(10**9))      # darhol javob beradi
```

## enumerate() va zip()

```python run
shaharlar = ["Toshkent", "Samarqand", "Buxoro"]
harorat = [31, 29, 34]

for i, shahar in enumerate(shaharlar, start=1):
    print(i, shahar)
for shahar, t in zip(shaharlar, harorat):
    print(f"{shahar}: {t}")
```

`zip()` eng qisqa ketma-ketlik tugaganda **jimgina** to'xtaydi va ma'lumot yo'qolishi mumkin. Uzunliklar teng bo'lishi shart bo'lsa, `strict=True` (Python 3.10) xato beradi:

```python run error
print(list(zip([1, 2, 3], ["a", "b"])))
print(list(zip([1, 2, 3], ["a", "b"], strict=True)))
```

## while

Takrorlar soni oldindan noma'lum bo'lganda ishlatiladi. Misol — Nyuton usuli bilan kvadrat ildiz:

```python run
son = 2
x = son
qadam = 0
while abs(x * x - son) > 1e-12:
    x = (x + son / x) / 2
    qadam += 1
print(x, "qadamlar:", qadam)
```

Shartga ta'sir qiladigan qiymat sikl ichida o'zgarmasa, sikl cheksiz bo'ladi.

> Bu sahifada sikl to'xtamay qolsa, **To'xtatish** tugmasini bosing. Dastur 10 soniyadan keyin o'zi ham to'xtaydi. Kompyuterda esa `Ctrl+C` ishlatiladi.

## break va continue

`break` siklni butunlay tugatadi, `continue` joriy qadamning qolganini tashlab, keyingisiga o'tadi:

```python run
qatorlar = ["12", "", "7", "xato", "5", "TAMOM", "100"]
jami = 0
for q in qatorlar:
    if q == "TAMOM":
        break
    if not q.isdigit():
        continue
    jami += int(q)
print(jami)
```

`break` faqat **eng ichki** sikldan chiqadi. Ikki qavatdan birdan chiqish uchun kodni funksiyaga olib, `return` ishlatish eng toza yo'l:

```python run
def top(jadval, kerak):
    for i, qator in enumerate(jadval):
        for j, qiymat in enumerate(qator):
            if qiymat == kerak:
                return i, j
    return None

print(top([[1, 2], [3, 4], [5, 6]], 4))
```

## Siklda else

`else` sikl **`break`siz** tugagandagina bajariladi. `continue` unga ta'sir qilmaydi. Asosiy qo'llanishi — qidirish:

```python run
for n in range(2, 12):
    for b in range(2, int(n ** 0.5) + 1):
        if n % b == 0:
            break
    else:
        print(n, end=" ")       # bo'luvchi topilmadi: tub son
```

`while` da ham xuddi shunday: shart yolg'onga aylansa, `else` bajariladi:

```python run
sanoq = 0
while sanoq < 3:
    sanoq += 1
else:
    print("tugadi:", sanoq)
```

## for qanday ishlaydi

`for` obyektdan `iter()` bilan **iterator** oladi va `StopIteration` chiqquncha `next()` ni chaqiradi. Quyidagi kod `for x in [10, 20]` bilan teng:

```python run
it = iter([10, 20])
while True:
    try:
        x = next(it)
    except StopIteration:
        break
    print(x)
```

Shu protokolni qo'llaydigan har qanday obyekt siklda ishlaydi. [Generatorlar](/python/generatorlar) aynan shunga asoslangan.

## itertools

Tayyor iteratorlar ichma-ich sikllarni qisqartiradi:

```python run
from itertools import product, combinations, chain, islice, count

print(list(product("AB", [1, 2])))
print(list(combinations(["Ali", "Laylo", "Jasur"], 2)))
print(list(chain([1, 2], [3])))
print(list(islice(count(10, 5), 4)))
```

## Samaradorlik

- Sikl ichida o'zgarmaydigan hisobni sikldan **tashqariga** chiqaring.
- Sikldagi `x in royxat` tekshiruvi O(n²) beradi, oldin `set` ga aylantiring.
- Yig'indi, eng katta, mavjudlik uchun `sum()`, `max()`, `any()`, `all()` bor.
--- task
`sonlar` ro'yxatidagi **juft** sonlarni tartibi bilan chiqaring. Ro'yxatda `237` uchrasa, dasturni to'xtating: undan keyingi sonlar chiqmasligi kerak.
--- starter
sonlar = [951, 402, 984, 651, 360, 69, 408, 319, 601, 485, 980, 507, 725, 547, 544,
          615, 83, 165, 141, 501, 263, 617, 865, 575, 219, 390, 984, 592, 236, 105, 942, 941,
          386, 462, 47, 418, 907, 344, 236, 375, 823, 566, 597, 978, 328, 615, 953, 345,
          237, 758, 919, 742]

for son in sonlar:
    print(son)
--- checks
_k = [str(x) for x in sonlar[:sonlar.index(237)] if x % 2 == 0]
_l = _out.split()
assert "237" not in _l and "758" not in _l, "237 uchraganda break bilan to'xtang."
assert all(int(x) % 2 == 0 for x in _l), "Toq sonlar ham chiqib ketdi: son % 2 bilan tekshiring."
assert _l == _k, "237 gacha bo'lgan hamma juft son tartibi bilan chiqishi kerak."
--- solution
sonlar = [951, 402, 984, 651, 360, 69, 408, 319, 601, 485, 980, 507, 725, 547, 544,
          615, 83, 165, 141, 501, 263, 617, 865, 575, 219, 390, 984, 592, 236, 105, 942, 941,
          386, 462, 47, 418, 907, 344, 236, 375, 823, 566, 597, 978, 328, 615, 953, 345,
          237, 758, 919, 742]

for son in sonlar:
    if son == 237:
        break
    if son % 2 == 1:
        continue
    print(son)
--- hints
- Avval 237 ni tekshirib, break qiling.
- Toq son uchun: if son % 2 == 1: continue
--- expected
402
984
360
408
980
544
390
984
592
236
942
386
462
418
344
236
566
978
328
--- task
`tublar(n)` — `n` gacha (`n` ham kiradi) barcha tub sonlar ro'yxati. **Eratosfen g'alviri** bilan: tub sonning karralilarini o'chirib borasiz. Har sonni alohida bo'lib tekshirish katta `n` da juda sekin.
--- starter
def tublar(n):
    natija = []
    for x in range(2, n + 1):
        for b in range(2, x):
            if x % b == 0:
                break
        else:
            natija.append(x)
    return natija

print(tublar(30))
--- checks
assert tublar(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], f"Natija: {tublar(30)}"
assert tublar(1) == [] and tublar(0) == [] and tublar(2) == [2] and tublar(25)[-1] == 23, "Chegaralar: 0 va 1 da bo'sh, 2 da [2], 25 tub emas."
import time as _t
_b = _t.perf_counter(); _x = tublar(20000); _b = _t.perf_counter() - _b
assert len(_x) == 2262, "20000 gacha 2262 ta tub son bor."
assert _b < 0.5, f"n = 20000 da {_b:.1f} soniya ketdi: g'alvir usulidan foydalaning."
--- solution
def tublar(n):
    tub = [True] * (n + 1)
    natija = []
    for x in range(2, n + 1):
        if not tub[x]:
            continue
        natija.append(x)
        for k in range(x * x, n + 1, x):
            tub[k] = False
    return natija

print(tublar(30))
--- hints
- n + 1 ta True dan iborat ro'yxat tuzing.
- Tub x topilsa, x*x dan boshlab x qadam bilan karralilarini False qiling.
--- expected
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
