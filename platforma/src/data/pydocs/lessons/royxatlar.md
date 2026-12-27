**Ro'yxat** (`list`) — tartiblangan va o'zgaruvchan ketma-ketlik. Boshqa tillardagi massivga o'xshaydi, lekin har xil turdagi obyektlarni saqlaydi va uzunligi dastur davomida o'zgaradi.

```python run
olchovlar = []
olchovlar.append(21.5)
olchovlar.append(22.1)
olchovlar.append(20.8)

print(olchovlar[0], olchovlar[-1])   # birinchi va oxirgi
print(len(olchovlar))
for qiymat in olchovlar:
    print(qiymat)
```

Indeks **0 dan** boshlanadi, manfiy indeks oxiridan sanaydi. Mavjud bo'lmagan indeksga murojaat `IndexError` beradi:

```python run error
sonlar = [1, 2, 3]
print(sonlar[10])
```

## Kesim (slice)

`[boshi:oxiri:qadam]` yangi ro'yxat qaytaradi. Oxirgi indeks natijaga kirmaydi, shuning uchun `len(a[i:j])` doim `j - i` ga teng, `a[:k] + a[k:]` esa asl ro'yxatni beradi. Indeksdan farqli o'laroq, kesim chegaradan chiqsa, xato bermaydi:

```python run
a = [10, 20, 30, 40, 50]
print(a[1:4], a[:2], a[3:])
print(a[::2], a[::-1])
print(a[2:100])              # xato yo'q

a[1:3] = [21, 22, 23]        # kesimga yozish uzunlikni ham o'zgartiradi
print(a)
```

## Metodlar va ularning narxi

Ro'yxat xotirada uzluksiz **havolalar massivi** sifatida saqlanadi. Bundan amallarning tezligi kelib chiqadi (`n` — uzunlik):

| Amal | Vazifasi | Murakkabligi |
| --- | --- | --- |
| `a[i]`, `a[i] = x` | o'qish, yozish | O(1) |
| `a.append(x)`, `a.pop()` | oxiriga qo'shish, oxiridan olish | O(1), o'rtacha |
| `a.insert(0, x)`, `a.pop(0)` | boshiga qo'shish, boshidan olish | O(n) |
| `x in a`, `a.index(x)`, `a.remove(x)` | qidirish, o'chirish | O(n) |
| `a.sort()` | saralash | O(n log n) |

```python run
navbat = ["A-101", "A-102"]
navbat.append("A-103")
navbat.insert(1, "B-001")
navbat.extend(["A-104", "A-105"])
print(navbat)

navbat.remove("B-001")          # qiymat bo'yicha, birinchi uchraganini
oxirgi = navbat.pop()           # oxirgisini olib tashlab, qaytaradi
print(navbat, oxirgi)
print("A-102" in navbat, navbat.index("A-103"), navbat.count("A-101"))
```

Ikki uchidan ham tez ishlaydigan navbat kerak bo'lsa, `collections.deque` ishlating:

```python run
from collections import deque

navbat = deque(["birinchi", "ikkinchi"], maxlen=3)
navbat.append("uchinchi")
print(navbat.popleft())
print(list(navbat))
```

## Saralash

`sort()` ro'yxatning o'zini o'zgartiradi va `None` qaytaradi. `sorted()` esa yangi ro'yxat qaytaradi. `key` parametri nimaga qarab solishtirishni belgilaydi:

```python run
xodimlar = [("Karimov", 4200), ("Aliyeva", 5100), ("Tosheva", 4200)]
print(sorted(xodimlar))
print(sorted(xodimlar, key=lambda x: x[1], reverse=True))

a = [3, 1, 2]
print(a.sort(), a)       # keng tarqalgan xato: a = a.sort()
```

Saralash **barqaror**: teng elementlarning o'zaro tartibi saqlanadi.

## Nusxa olish

`b = a` nusxa olmaydi. `a.copy()`, `a[:]` va `list(a)` **sayoz** nusxa oladi: tashqi ro'yxat yangi, ichki obyektlar esa umumiy. To'liq nusxa uchun `copy.deepcopy` kerak:

```python run
import copy

asl = [[1, 2], [3, 4]]
sayoz = asl.copy()
chuqur = copy.deepcopy(asl)

asl[0].append(99)
print("sayoz: ", sayoz)
print("chuqur:", chuqur)
```

Xuddi shu sabab bilan `[[0] * 3] * 2` xavfli: ikkala qator bitta obyekt bo'lib chiqadi.

```python run
xato = [[0] * 3] * 2
xato[0][0] = 1
print(xato)

togri = [[0] * 3 for _ in range(2)]
togri[0][0] = 1
print(togri)
```

## Aylanayotganda o'chirmang

Sikl ichida o'sha ro'yxatdan element o'chirilsa, indekslar siljiydi va ba'zi elementlar tekshirilmay qoladi. Yangi ro'yxat yarating:

```python run
a = [2, 4, 6, 7]
for x in a:
    if x % 2 == 0:
        a.remove(x)
print("xato:  ", a)

a = [2, 4, 6, 7]
a = [x for x in a if x % 2 != 0]
print("to'g'ri:", a)
```

## Tuple

`tuple` — o'zgarmas ketma-ketlik. U ma'nosi o'rniga bog'liq bo'lgan qiymatlar to'plami uchun ishlatiladi: koordinata, jadval qatori, funksiyaning bir nechta natijasi. Elementlari o'zgarmas bo'lsa, lug'at kaliti ham bo'la oladi:

```python run
nuqta = (41.31, 69.24)
kenglik, uzunlik = nuqta
print(kenglik, uzunlik)

masofa = {("Toshkent", "Samarqand"): 300}
print(masofa["Toshkent", "Samarqand"])
print(type((5)), type((5,)))      # tuple'ni qavs emas, vergul yasaydi
```

Ro'yxat bir turdagi, soni o'zgaruvchan elementlar uchun, tuple esa tuzilishi qat'iy yozuv uchun mos.
--- task
Kunlik harorat o'lchovlari berilgan. **Asl ro'yxatni o'zgartirmasdan** hisoblang:

- `oxirgi_uch` — oxirgi uchta o'lchov;
- `saralangan` — kamayish tartibidagi yangi ro'yxat;
- `toza` — `-99` (sensor xatosi) qiymatlari olib tashlangan yangi ro'yxat;
- `yangi` — asl ro'yxat nusxasi, oxiriga `23` qo'shilgan.
--- starter
harorat = [21, 24, -99, 19, 26, -99, 22]

oxirgi_uch = []
saralangan = []
toza = []
yangi = []

print(harorat)
print(oxirgi_uch)
print(saralangan)
print(toza)
print(yangi)
--- checks
assert harorat == [21, 24, -99, 19, 26, -99, 22], f"Asl ro'yxat o'zgarib ketdi: {harorat}. Nusxa oling yoki sorted() ishlating."
assert oxirgi_uch == [26, -99, 22], f"oxirgi_uch: {oxirgi_uch}. Manfiy indeksli kesim: harorat[-3:]"
assert saralangan == sorted(harorat, reverse=True), f"saralangan: {saralangan}. sort() None qaytaradi, sorted() yangi ro'yxat."
assert toza == [21, 24, 19, 26, 22], f"toza: {toza}. Hamma -99 olib tashlansin, tartib saqlansin."
assert yangi == harorat + [23], f"yangi: {yangi}"
--- solution
harorat = [21, 24, -99, 19, 26, -99, 22]

oxirgi_uch = harorat[-3:]
saralangan = sorted(harorat, reverse=True)
toza = [t for t in harorat if t != -99]
yangi = harorat.copy()
yangi.append(23)

print(harorat)
print(oxirgi_uch)
print(saralangan)
print(toza)
print(yangi)
--- hints
- sort() ro'yxatning o'zini o'zgartiradi, sorted() yangi ro'yxat qaytaradi.
- Siklda remove() elementlarni o'tkazib yuboradi, yangi ro'yxat yarating.
- Nusxa: harorat.copy()
--- expected
[21, 24, -99, 19, 26, -99, 22]
[26, -99, 22]
[26, 24, 22, 21, 19, -99, -99]
[21, 24, 19, 26, 22]
[21, 24, -99, 19, 26, -99, 22, 23]
--- task
`aylantir(a, k)` — ro'yxatni `k` qadam **o'ngga** aylantirsin: `[1, 2, 3, 4, 5]`, `2` → `[4, 5, 1, 2, 3]`. Yangi ro'yxat qaytsin, asl o'zgarmasin. `k` uzunlikdan katta yoki manfiy (chapga) ham bo'lishi mumkin.

`bolaklar(a, n)` — ro'yxatni `n` tadan bo'laklarga ajratsin, oxirgisi qisqaroq bo'lishi mumkin: `[1, 2, 3, 4, 5]`, `2` → `[[1, 2], [3, 4], [5]]`.
--- starter
def aylantir(a, k):
    return a

def bolaklar(a, n):
    return [a]

print(aylantir([1, 2, 3, 4, 5], 2))
print(bolaklar([1, 2, 3, 4, 5], 2))
--- checks
_a = [1, 2, 3, 4, 5]
for _k, _j in [(2, [4, 5, 1, 2, 3]), (0, [1, 2, 3, 4, 5]), (7, [4, 5, 1, 2, 3]), (-1, [2, 3, 4, 5, 1]), (5, [1, 2, 3, 4, 5])]:
    assert aylantir(_a, _k) == _j, f"aylantir([1, 2, 3, 4, 5], {_k}) = {_j} bo'lishi kerak, hozir {aylantir(_a, _k)}."
assert _a == [1, 2, 3, 4, 5] and aylantir(_a, 0) is not _a, "Yangi ro'yxat qaytsin, asl o'zgarmasin."
assert aylantir([], 3) == [], "Bo'sh ro'yxatda xato chiqmasin (0 ga bo'lish)."
assert bolaklar(_a, 2) == [[1, 2], [3, 4], [5]] and bolaklar(_a, 9) == [[1, 2, 3, 4, 5]] and bolaklar([], 2) == [], f"bolaklar natijasi: {bolaklar(_a, 2)}"
--- solution
def aylantir(a, k):
    if not a:
        return []
    k %= len(a)
    return a[-k:] + a[:-k] if k else a[:]

def bolaklar(a, n):
    return [a[i:i + n] for i in range(0, len(a), n)]

print(aylantir([1, 2, 3, 4, 5], 2))
print(bolaklar([1, 2, 3, 4, 5], 2))
--- hints
- k % len(a) katta va manfiy qadamlarni ham 0..len-1 oralig'iga keltiradi.
- range(0, len(a), n) bo'laklar boshlanishini beradi.
--- expected
[4, 5, 1, 2, 3]
[[1, 2], [3, 4], [5]]
