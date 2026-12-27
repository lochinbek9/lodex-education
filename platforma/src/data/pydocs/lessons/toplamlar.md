**To'plam** (`set`) — takrorlanmaydigan elementlarning tartibsiz yig'indisi, matematikadagi to'plamning o'zi. Ikki ishda tengi yo'q: takrorlarni yo'qotish va elementning bor-yo'qligini tez tekshirish.

```python run
gap = "my name is Eric and Eric is my name"
sozlar = set(gap.split())
print(len(gap.split()), len(sozlar))
print(sorted(sozlar))
```

To'plam tartibni saqlamaydi, shuning uchun uni chiqarganda elementlar har safar boshqacha joylashishi mumkin. Tartib kerak bo'lsa — `sorted()`.

## Yaratish

```python run
a = {1, 2, 3}
b = set([3, 3, 4])
c = {x % 3 for x in range(10)}
print(a, b, c)
print(type({}).__name__, type(set()).__name__)    # {} — bo'sh lug'at
```

Elementlar xeshlanadigan bo'lishi kerak: son, matn, tuple mumkin, ro'yxat va lug'at mumkin emas.

## O'zgartirish

```python run
r = {"o'qish", "yozish"}
r.add("yozish")             # allaqachon bor: o'zgarish yo'q
r.update(["o'chirish", "ulashish"])
r.discard("mavjud emas")    # yo'q bo'lsa ham xato bermaydi
r.remove("ulashish")        # yo'q bo'lsa KeyError
print(sorted(r), len(r))
```

## To'plam amallari

A va B tadbirlar ishtirokchilari:

```python run
a = {"Jake", "John", "Eric"}
b = {"John", "Jill"}

print("ikkalasida:     ", a.intersection(b))
print("faqat bittasida:", sorted(a.symmetric_difference(b)))
print("a da, b da yo'q:", sorted(a.difference(b)))
print("b da, a da yo'q:", sorted(b.difference(a)))
print("hammasi:        ", sorted(a.union(b)))
```

| Metod | Operator | Ma'nosi |
| --- | --- | --- |
| `a.intersection(b)` | `a & b` | kesishma |
| `a.union(b)` | `a \| b` | birlashma |
| `a.difference(b)` | `a - b` | ayirma, tartib **muhim** |
| `a.symmetric_difference(b)` | `a ^ b` | faqat bittasida borlar |
| `a.issubset(b)` | `a <= b` | a butunlay b ichida |
| `a.isdisjoint(b)` | | umumiy element yo'q |

Operator ikkala tomonda to'plam talab qiladi, metod esa istalgan iterable'ni qabul qiladi:

```python run
a = {1, 2, 3}
print(a.union([3, 4], (5,)))
try:
    a | [3, 4]
except TypeError as xato:
    print(xato)
a &= {2, 3, 9}              # joyida o'zgartirish
print(a)
```

## Tezlik

To'plam ham lug'at kabi xesh-jadval: `x in s` o'rtacha **O(1)**, ro'yxatda esa **O(n)**. Ko'p marta tekshiriladigan ro'yxatni bir marta to'plamga aylantirish kifoya:

```python run
import time

royxat = list(range(100_000))
toplam = set(royxat)

def olch(joy):
    t = time.perf_counter()
    for _ in range(100):
        99_999 in joy
    return (time.perf_counter() - t) * 1000

print(f"ro'yxat: {olch(royxat):.2f} ms")
print(f"to'plam: {olch(toplam):.4f} ms")
```

## Amaliy naqshlar

```python run
# Tartibni saqlab, takrorlarni yo'qotish
a = ["b", "a", "b", "c", "a"]
print(list(dict.fromkeys(a)))

# Takrorlangan elementlarni topish
korilgan, takror = set(), set()
for x in a:
    if x in korilgan:
        takror.add(x)
    korilgan.add(x)
print(sorted(takror))

# Majburiy maydonlarni tekshirish
majburiy = {"ism", "email", "telefon"}
forma = {"ism": "Laylo", "email": "l@example.com"}
print("yetishmaydi:", majburiy - forma.keys())
```

Lug'at kalitlari (`d.keys()`) ham to'plam amallarini qo'llaydi, oxirgi misol shunga tayangan.

## frozenset

O'zgarmas to'plam. U xeshlanadi, ya'ni lug'at kaliti yoki boshqa to'plam elementi bo'la oladi:

```python run
yonalish = {frozenset({"Toshkent", "Samarqand"}): 300}
print(yonalish[frozenset({"Samarqand", "Toshkent"})])    # tartib ahamiyatsiz
```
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
--- task
Ikki kunlik foydalanuvchilar ro'yxatini solishtiring. `solishtir(kecha, bugun)` lug'at qaytarsin (hammasi `set`):

- `yangi`, `ketgan`, `qolgan`;
- `ulush` — o'xshashlik (Jakkar koeffitsiyenti): umumiylar soni / birlashma soni, 2 xona. Ikkalasi bo'sh bo'lsa `1.0`.

`takrorsiz(a)` — ro'yxatdan takrorlarni **tartibni saqlab** olib tashlasin, O(n).
--- starter
def solishtir(kecha, bugun):
    return {"yangi": set(), "ketgan": set(), "qolgan": set(), "ulush": 0}

def takrorsiz(a):
    return list(set(a))

n = solishtir(["ali", "vali", "guli"], ["guli", "ali", "nodir", "ali"])
print({k: sorted(v) if isinstance(v, set) else v for k, v in n.items()})
print(takrorsiz([3, 1, 3, 2, 1]))
--- checks
_n = solishtir(["a", "b", "c"], ["c", "a", "d", "a"])
assert _n == {"yangi": {"d"}, "ketgan": {"b"}, "qolgan": {"a", "c"}, "ulush": 0.5}, f"Natija: {_n}"
assert solishtir([], [])["ulush"] == 1.0 and solishtir(["a"], [])["ulush"] == 0, "Bo'sh ro'yxatlarda nolga bo'lish xatosi chiqmasin."
assert takrorsiz([3, 1, 3, 2, 1]) == [3, 1, 2] and takrorsiz([]) == [], f"takrorsiz([3, 1, 3, 2, 1]) = [3, 1, 2] bo'lishi kerak, hozir {takrorsiz([3, 1, 3, 2, 1])}."
import time as _t
_b = _t.perf_counter(); takrorsiz(list(range(20000)))
assert _t.perf_counter() - _b < 0.5, "Juda sekin: ro'yxatda qidirmang, to'plam yoki lug'at ishlating."
--- solution
def solishtir(kecha, bugun):
    k, b = set(kecha), set(bugun)
    return {
        "yangi": b - k,
        "ketgan": k - b,
        "qolgan": k & b,
        "ulush": round(len(k & b) / len(k | b), 2) if k | b else 1.0,
    }

def takrorsiz(a):
    return list(dict.fromkeys(a))

n = solishtir(["ali", "vali", "guli"], ["guli", "ali", "nodir", "ali"])
print({k: sorted(v) if isinstance(v, set) else v for k, v in n.items()})
print(takrorsiz([3, 1, 3, 2, 1]))
--- hints
- Ayirma, kesishma, birlashma: -, &, |.
- dict.fromkeys(a) kalitlar tartibini saqlaydi.
--- expected
{'yangi': ['nodir'], 'ketgan': ['vali'], 'qolgan': ['ali', 'guli'], 'ulush': 0.5}
[3, 1, 2]
