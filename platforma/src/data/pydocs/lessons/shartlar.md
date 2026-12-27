Shart dasturga qaror qabul qilishni o'rgatadi. Har bir taqqoslash natijasi `True` yoki `False` bo'ladi:

```python run
x = 2
print(x == 2)   # tengmi?
print(x == 3)
print(x != 3)   # teng emasmi?
print(x < 3, x >= 2)
```

> `=` qiymat beradi, `==` tenglikni tekshiradi. Bu eng ko'p uchraydigan xatolardan biri.

## if, elif, else

```python run
ball = 78

if ball >= 86:
    print("A'lo")
elif ball >= 71:
    print("Yaxshi")
elif ball >= 56:
    print("Qoniqarli")
else:
    print("Qayta topshirish kerak")
```

Shartlar yuqoridan pastga tekshiriladi va **birinchi to'g'ri kelgani** bajariladi, qolganlari o'tkazib yuboriladi. Har bir shart oxirida `:` turadi, ichidagi kod 4 ta bo'sh joy bilan yoziladi.

## and, or, not

```python run
yosh = 14
ruxsat = True

if yosh >= 12 and ruxsat:
    print("Ikkala shart ham bajarildi")
if yosh < 7 or yosh > 65:
    print("Bepul chipta")
if not ruxsat:
    print("Ruxsat yo'q")
print(10 < yosh < 18)   # qo'sh taqqoslash ham mumkin
```

## in operatori

Qiymat ro'yxat, matn yoki lug'at ichida bor-yo'qligini tekshiradi:

```python run
ism = "Laylo"
if ism in ["Ali", "Laylo"]:
    print("Ro'yxatda bor")
```

## Bo'sh qiymatlar

Python bo'sh narsalarni "yolg'on" deb hisoblaydi: `0`, `""`, `[]`, `{}`, `None`. Shuning uchun ro'yxat bo'shligini oddiy tekshirsa bo'ladi:

```python run
savat = []
if savat:
    print("Savatda mahsulot bor")
else:
    print("Savat bo'sh")
```

## == va is farqi

`==` **qiymatlarni**, `is` esa ikkalasi **bitta obyekt** ekanini tekshiradi:

```python run
a = [1, 2, 3]
b = [1, 2, 3]
print(a == b)    # qiymati bir xil
print(a is b)    # lekin ikkita alohida ro'yxat
```

`is` odatda faqat `None` bilan ishlatiladi: `if natija is None`.

## Bir satrli shart

```python run
harorat = 34
holat = "issiq" if harorat > 30 else "salqin"
print(holat)
```
--- task
O'zgaruvchilar qiymatini shunday o'zgartiringki, **har bir** `if` sharti rost bo'lsin va beshala satr ham chiqsin. `if` qismiga tegmang.
--- starter
# Shu qiymatlarni o'zgartiring
son = 10
ikkinchi_son = 10
birinchi_royxat = []
ikkinchi_royxat = [1, 2, 3]

if son > 15:
    print("1")
if birinchi_royxat:
    print("2")
if len(ikkinchi_royxat) == 2:
    print("3")
if len(birinchi_royxat) + len(ikkinchi_royxat) == 5:
    print("4")
if birinchi_royxat and birinchi_royxat[0] == 1 and not ikkinchi_son:
    print("5")
--- checks
assert "if son > 15" in _src and "not ikkinchi_son" in _src, "if shartlarini o'zgartirmang, faqat qiymatlarni almashtiring."
_l = _out.split()
for _n, _m in [("1", "son 15 dan katta bo'lishi kerak."), ("2", "birinchi_royxat bo'sh bo'lmasin."), ("3", "ikkinchi_royxatda 2 ta element bo'lishi kerak."), ("4", "Ikkala ro'yxatda jami 5 ta element bo'lishi kerak."), ("5", "birinchi_royxat 1 dan boshlansin, ikkinchi_son esa 0 bo'lsin.")]:
    assert _n in _l, _m
--- solution
son = 16
ikkinchi_son = 0
birinchi_royxat = [1, 2, 3]
ikkinchi_royxat = [1, 2]

if son > 15:
    print("1")
if birinchi_royxat:
    print("2")
if len(ikkinchi_royxat) == 2:
    print("3")
if len(birinchi_royxat) + len(ikkinchi_royxat) == 5:
    print("4")
if birinchi_royxat and birinchi_royxat[0] == 1 and not ikkinchi_son:
    print("5")
--- hints
- Bo'sh ro'yxat va 0 soni shartda «yolg'on» hisoblanadi.
- Ikkinchi ro'yxatda 2 ta element bo'lsa, birinchisida nechta bo'lishi kerak?
--- expected
1
2
3
4
5
