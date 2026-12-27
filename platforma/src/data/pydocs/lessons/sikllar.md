Sikl kodni takrorlaydi. Python'da ikki xil sikl bor: `for` va `while`.

## for sikli

`for` ketma-ketlikning har bir elementini birma-bir oladi:

```python run
tub_sonlar = [2, 3, 5, 7]
for son in tub_sonlar:
    print(son)

for harf in "Robot":
    print(harf, end=" ")
```

Ma'lum marta takrorlash uchun `range()` ishlatiladi. U oxirgi sonni **qo'shmaydi**:

```python run
for i in range(5):          # 0 1 2 3 4
    print(i, end=" ")
print()
for i in range(3, 6):       # 3 4 5
    print(i, end=" ")
print()
for i in range(3, 10, 2):   # 3 5 7 9: qadam 2
    print(i, end=" ")
```

Elementning raqami ham kerak bo'lsa, `enumerate()`, ikki ro'yxatni birga aylanish uchun `zip()` bor:

```python run
ismlar = ["Ali", "Laylo", "Jasur"]
ballar = [90, 95, 88]
for i, ism in enumerate(ismlar, start=1):
    print(i, ism)
for ism, ball in zip(ismlar, ballar):
    print(f"{ism}: {ball}")
```

## while sikli

`while` shart rost bo'lib turguncha takrorlaydi:

```python run
sanoq = 0
while sanoq < 5:
    print(sanoq)
    sanoq += 1      # bu satr bo'lmasa, sikl hech qachon tugamaydi
```

> Sikl to'xtamay qolsa, **To'xtatish** tugmasini bosing. Dastur 10 soniyadan keyin o'zi ham to'xtaydi.

## break va continue

`break` sikldan butunlay chiqadi, `continue` esa shu qadamni tashlab, keyingisiga o'tadi:

```python run
sanoq = 0
while True:
    sanoq += 1
    if sanoq == 5:
        break
print("to'xtadi:", sanoq)

for x in range(10):
    if x % 2 == 0:
        continue        # juft sonlar o'tkazib yuboriladi
    print(x, end=" ")
```

## Siklning else qismi

Python'ning o'ziga xos imkoniyati: sikl `break` bilan uzilmasdan tugasa, `else` bajariladi. Bu qidirishda qulay:

```python run
kerak = 4
for son in [1, 3, 5]:
    if son == kerak:
        print("Topildi")
        break
else:
    print("Ro'yxatda yo'q")
```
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
