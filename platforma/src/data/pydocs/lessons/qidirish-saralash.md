Texnik suhbatdagi masalalarning katta qismi uchta usulga tayanadi: **ikkilik qidiruv**, **ikki ko'rsatkich** va **sirpanuvchi oyna**. Bu darsda ularni va saralash algoritmlarining ishlash tamoyilini ko'ramiz.

## Ikkilik qidiruv

Saralangan ma'lumotda har qadamda yarmi tashlanadi: O(log n). Yozilishi oddiy, lekin chegaralarda xato qilish oson. Ishonchli andoza — yarim ochiq oraliq `[chap, ong)`:

```python run
def birinchi_katta_teng(a, x):
    chap, ong = 0, len(a)
    while chap < ong:
        orta = (chap + ong) // 2
        if a[orta] < x:
            chap = orta + 1        # javob o'ngda
        else:
            ong = orta             # orta ham javob bo'lishi mumkin
    return chap

a = [1, 3, 3, 3, 8]
print([birinchi_katta_teng(a, x) for x in (0, 3, 4, 9)])
```

Bu `bisect.bisect_left` ning o'zi. Amalda tayyorini ishlating, suhbatda esa qo'lda yozishni so'rashadi.

## Javob bo'yicha qidiruv

Ikkilik qidiruv faqat ro'yxat uchun emas. Shart "yo'q, yo'q, ..., ha, ha" ko'rinishida **monoton** bo'lsa, birinchi "ha" ni topish mumkin. Masalan: barcha yukni `kun` kunda tashish uchun mashinaning eng kichik sig'imi:

```python run
def yetadimi(yuklar, sigim, kun):
    kerak, joriy = 1, 0
    for y in yuklar:
        if joriy + y > sigim:
            kerak, joriy = kerak + 1, 0
        joriy += y
    return kerak <= kun

def eng_kichik_sigim(yuklar, kun):
    chap, ong = max(yuklar), sum(yuklar)
    while chap < ong:
        orta = (chap + ong) // 2
        if yetadimi(yuklar, orta, kun):
            ong = orta
        else:
            chap = orta + 1
    return chap

print(eng_kichik_sigim([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5))
```

## Ikki ko'rsatkich

Saralangan ro'yxatda yig'indisi `m` bo'lgan juftlik. Yig'indi kichik bo'lsa, chapni, katta bo'lsa, o'ngni suramiz. O(n) vaqt, O(1) xotira:

```python run
def juftlik(a, m):
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == m:
            return a[i], a[j]
        if s < m:
            i += 1
        else:
            j -= 1
    return None

print(juftlik([1, 2, 4, 7, 11], 13), juftlik([1, 2], 9))
```

Xuddi shu usul palindromni tekshirish, ikki saralangan ro'yxatni birlashtirish va takrorlarni joyida o'chirishda ishlaydi.

## Sirpanuvchi oyna

Ketma-ket bo'lak haqidagi savollar uchun. O'ng chegara oldinga yuradi, shart buzilsa, chapi quvib yetadi:

```python run
def takrorsiz(matn):
    oxirgi, bosh, eng = {}, 0, 0
    for i, b in enumerate(matn):
        if oxirgi.get(b, -1) >= bosh:
            bosh = oxirgi[b] + 1
        oxirgi[b] = i
        eng = max(eng, i - bosh + 1)
    return eng

print(takrorsiz("abcabcbb"), takrorsiz("bbbb"), takrorsiz(""))
```

Ikkala chegara ham faqat oldinga yuradi, shuning uchun jami O(n).

## Saralash algoritmlari

| Algoritm | O'rtacha | Eng yomon | Xotira | Barqaror |
| --- | --- | --- | --- | --- |
| Pufakcha, qo'yish | O(n²) | O(n²) | O(1) | ha |
| Birlashtirish (merge) | O(n log n) | O(n log n) | O(n) | ha |
| Tezkor (quick) | O(n log n) | O(n²) | O(log n) | yo'q |
| Uyum (heap) | O(n log n) | O(n log n) | O(1) | yo'q |
| Python `sorted` | O(n log n) | O(n log n) | O(n) | ha |

**Barqaror** — teng kalitli elementlar o'z tartibini saqlaydi. Shuning uchun Python'da avval ikkinchi, keyin birinchi mezon bo'yicha saralash mumkin.

Birlashtirib saralash "bo'lib tashla va hukmronlik qil" usulining namunasi:

```python run
def birlashtir(a, b):
    natija, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:               # <= barqarorlikni saqlaydi
            natija.append(a[i]); i += 1
        else:
            natija.append(b[j]); j += 1
    return natija + a[i:] + b[j:]

def saralash(a):
    if len(a) < 2:
        return a
    o = len(a) // 2
    return birlashtir(saralash(a[:o]), saralash(a[o:]))

print(saralash([5, 2, 9, 1, 5]))
```

Bo'linish log n qavat, har qavatda jami `n` amal: O(n log n). Solishtirishga asoslangan saralash bundan tez bo'la olmaydi. Qiymatlar oralig'i kichik bo'lsa, **sanab saralash** O(n + k) beradi.

Python'ning o'rnatilgan saralashi tayyor tartiblangan bo'laklardan foydalanadi: deyarli saralangan ro'yxatda O(n) ga yaqin ishlaydi.

## Quickselect

`k`-eng kichik elementni topish uchun hammasini saralash shart emas. Bo'laklarning faqat bittasida davom etsak, o'rtacha O(n):

```python run
import random

def k_chi(a, k):
    tayanch = random.choice(a)
    kichik = [x for x in a if x < tayanch]
    teng = sum(x == tayanch for x in a)
    if k < len(kichik):
        return k_chi(kichik, k)
    if k < len(kichik) + teng:
        return tayanch
    return k_chi([x for x in a if x > tayanch], k - len(kichik) - teng)

print(k_chi([7, 1, 5, 3, 9], 2))      # mediana
```
--- task
`oraliq(a, x)` — saralangan `a` ro'yxatida `x` ning **birinchi va oxirgi** indeksini `(birinchi, oxirgi)` ko'rinishida qaytaring, bo'lmasa `(-1, -1)`.

Talab: O(log n), `bisect` modulisiz. `a` da millionlab bir xil element bo'lishi mumkin.
--- starter
def oraliq(a, x):
    return (-1, -1)

print(oraliq([1, 2, 2, 2, 5], 2))
print(oraliq([1, 2, 2, 2, 5], 3))
--- checks
assert "bisect" not in _src, "bisect modulisiz, qo'lda yozing."
class _A(list):
    n = 0
    def __getitem__(self, i):
        assert not isinstance(i, slice), "Kesim nusxa oladi (O(n)): faqat indeks bilan ishlang."
        _A.n += 1
        return super().__getitem__(i)
    def _y(self, *a): raise AssertionError("Butun ro'yxatni aylanib chiqmang: O(log n) kerak.")
    __iter__ = index = count = __contains__ = __reversed__ = _y
def _q(a, x):
    _A.n = 0
    return oraliq(_A(a), x)
for _a, _x, _j in [([1, 2, 2, 2, 5], 2, (1, 3)), ([1, 2, 2, 2, 5], 3, (-1, -1)), ([], 1, (-1, -1)), ([4], 4, (0, 0)), ([1, 3], 9, (-1, -1)), ([1, 1, 2], 1, (0, 1)), ([1, 2, 2], 2, (1, 2))]:
    assert _q(_a, _x) == _j, f"oraliq({_a}, {_x}) = {_j} bo'lishi kerak, hozir {_q(_a, _x)}."
assert _q([7] * 100000, 7) == (0, 99999), "Hammasi bir xil bo'lgan ro'yxatda natija noto'g'ri."
assert _A.n < 200, f"{_A.n} marta o'qildi. O(log n) uchun ikkala chegarani ham ikkilik qidiruv bilan toping."
--- solution
def chegara(a, x, qatiy):
    chap, ong = 0, len(a)
    while chap < ong:
        orta = (chap + ong) // 2
        if a[orta] < x or (qatiy and a[orta] == x):
            chap = orta + 1
        else:
            ong = orta
    return chap

def oraliq(a, x):
    b = chegara(a, x, False)
    o = chegara(a, x, True)
    return (b, o - 1) if b < o else (-1, -1)

print(oraliq([1, 2, 2, 2, 5], 2))
print(oraliq([1, 2, 2, 2, 5], 3))
--- hints
- Ikki marta qidiring: birinchi >= x va birinchi > x o'rinlar.
- Ikkinchisidan bitta ayirsangiz, oxirgi indeks chiqadi.
--- expected
(1, 3)
(-1, -1)
--- task
`birlashtir(oraliqlar)` — kesishadigan yoki tutashgan vaqt oraliqlarini birlashtiring: `[(9, 11), (10, 12), (14, 15)]` → `[(9, 12), (14, 15)]`. Kirish saralanmagan bo'lishi mumkin va u **o'zgarmasin**. Uchrashuvlar jadvali masalalarining asosi.
--- starter
def birlashtir(oraliqlar):
    return oraliqlar

print(birlashtir([(14, 15), (9, 11), (10, 12)]))
--- checks
for _k, _j in [([(14, 15), (9, 11), (10, 12)], [(9, 12), (14, 15)]), ([], []), ([(1, 10), (2, 3)], [(1, 10)]), ([(1, 2), (2, 3)], [(1, 3)]), ([(5, 6), (1, 2)], [(1, 2), (5, 6)]), ([(1, 4), (0, 1), (3, 9), (11, 12)], [(0, 9), (11, 12)])]:
    _n = list(_k)
    _r = [tuple(o) for o in birlashtir(_k)]
    assert _r == _j, f"birlashtir({_n}) = {_j} bo'lishi kerak, hozir {_r}."
    assert _k == _n, "Kirish ro'yxati o'zgarmasin: sorted ishlating."
--- solution
def birlashtir(oraliqlar):
    natija = []
    for b, o in sorted(oraliqlar):
        if natija and b <= natija[-1][1]:
            natija[-1] = (natija[-1][0], max(natija[-1][1], o))
        else:
            natija.append((b, o))
    return natija

print(birlashtir([(14, 15), (9, 11), (10, 12)]))
--- hints
- Boshlanish vaqti bo'yicha saralang: kesishadiganlar yonma-yon keladi.
- Birinchisi ikkinchisini butunlay o'z ichiga olishi mumkin, shuning uchun max kerak.
--- expected
[(9, 12), (14, 15)]
