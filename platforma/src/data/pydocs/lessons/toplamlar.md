**To'plam** (`set`) — takrorlanmaydigan qiymatlar yig'indisi. Unda tartib yo'q, lekin biror qiymat bor-yo'qligini juda tez aytadi.

```python run
gap = "olma nok olma uzum nok olma"
print(sorted(set(gap.split())))      # takrorlar yo'qoldi

ranglar = {"qizil", "yashil"}
ranglar.add("ko'k")
ranglar.add("qizil")                 # allaqachon bor: hech narsa o'zgarmaydi
ranglar.discard("sariq")             # yo'q bo'lsa ham xato bermaydi
print(len(ranglar), "qizil" in ranglar)
```

> Bo'sh to'plam `set()` deb yaratiladi. `{}` — bu bo'sh **lug'at**.

To'plamni chiqarganda tartib har safar boshqacha bo'lishi mumkin. Tartib kerak bo'lsa, `sorted()` ishlating.

## To'plam amallari

Ikki to'garak ishtirokchilarini solishtiraylik:

```python run
robot = {"Ali", "Laylo", "Jasur"}
python = {"Laylo", "Jasur", "Nodira"}

print("ikkalasida:", sorted(robot & python))
print("jami:", sorted(robot | python))
print("faqat robotda:", sorted(robot - python))
print("faqat bittasida:", sorted(robot ^ python))
```

| Belgi | Metod | Ma'nosi |
| --- | --- | --- |
| `&` | `intersection` | kesishma: ikkalasida bor |
| `\|` | `union` | birlashma: hammasi |
| `-` | `difference` | ayirma: birinchisida bor, ikkinchisida yo'q |
| `^` | `symmetric_difference` | faqat bittasida bor |

```python run
a = {1, 2}
b = {1, 2, 3, 4}
print(a <= b)             # a butunlay b ichidami?
print(a.isdisjoint({9}))  # umumiy element yo'qmi?
```

## Nega tez?

Ro'yxatda qidirish elementlarni birma-bir ko'radi. To'plam esa joyini darhol topadi. Ko'p marta `in` bilan tekshirsangiz, ro'yxatni to'plamga aylantiring:

```python run
import time

royxat = list(range(200_000))
toplam = set(royxat)

t = time.perf_counter()
for _ in range(50):
    199_999 in royxat
r = time.perf_counter() - t

t = time.perf_counter()
for _ in range(50):
    199_999 in toplam
s = time.perf_counter() - t
print("to'plam tezroq:", s < r)
```

To'plam elementi o'zgarmas bo'lishi kerak: son, matn, tuple mumkin, ro'yxat mumkin emas.
--- task
`a` — tadbirga taklif qilinganlar, `b` — kelganlar. `kelmaganlar` to'plamiga taklif qilingan, lekin **kelmagan** odamlarni yozing va ularni alifbo tartibida chiqaring.
--- starter
a = {"Jamila", "Ali", "Jasur", "Laylo"}
b = {"Jasur", "Ali"}

kelmaganlar = set()
print(sorted(kelmaganlar))
--- checks
assert isinstance(kelmaganlar, set), "kelmaganlar to'plam bo'lishi kerak."
assert kelmaganlar == {"Jamila", "Laylo"}, "a da bor, b da yo'q odamlar kerak: ayirma amali."
assert _out.strip() == "['Jamila', 'Laylo']", "print(sorted(kelmaganlar)) bilan chiqaring."
--- solution
a = {"Jamila", "Ali", "Jasur", "Laylo"}
b = {"Jasur", "Ali"}

kelmaganlar = a - b
print(sorted(kelmaganlar))
--- hints
- Ayirma: a - b yoki a.difference(b)
--- expected
['Jamila', 'Laylo']
