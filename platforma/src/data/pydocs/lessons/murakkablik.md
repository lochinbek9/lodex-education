Suhbatda yechimingizdan keyin beriladigan birinchi savol: "Murakkabligi qanday?" **Big O** ma'lumot hajmi `n` o'sganda ish miqdori qanday o'sishini ko'rsatadi. U soniyani emas, **o'sish tezligini** bildiradi.

## Asosiy sinflar

| Belgi | Nomi | n = 1 000 000 da amallar | Misol |
| --- | --- | --- | --- |
| O(1) | o'zgarmas | 1 | lug'atdan olish |
| O(log n) | logarifmik | ~20 | ikkilik qidiruv |
| O(n) | chiziqli | 1 million | bitta sikl |
| O(n log n) | — | ~20 million | saralash |
| O(n²) | kvadratik | 10¹² | ichma-ich sikl |
| O(2ⁿ) | eksponensial | amalda imkonsiz | barcha qism to'plamlar |

Taxminiy o'lchov: Python bir soniyada 10–50 million oddiy amal bajaradi. Demak, `n = 100 000` bo'lsa, O(n²) yechim yaramaydi, O(n log n) kerak.

```python run
import math
print(f"{'n':>8}{'log n':>8}{'n log n':>12}{'n^2':>16}")
for n in (10, 1000, 100_000):
    print(f"{n:>8}{math.log2(n):>8.0f}{n * math.log2(n):>12.0f}{n * n:>16}")
```

## Hisoblash qoidalari

1. **O'zgarmas ko'paytuvchi tashlanadi**: O(3n) = O(n).
2. **Eng tez o'sadigan qism qoladi**: O(n² + n) = O(n²).
3. **Ketma-ket** qismlar qo'shiladi, **ichma-ich** qismlar ko'paytiriladi.
4. Har xil kirishlar uchun har xil harf: ikki ro'yxat bo'yicha sikl O(n · m), O(n²) emas.

```python run
def a(sonlar):                 # O(n): ikkita ketma-ket sikl
    return sum(sonlar) + max(sonlar)

def b(n):                      # O(log n): har qadamda ikki marta kamayadi
    qadam = 0
    while n > 1:
        n //= 2
        qadam += 1
    return qadam

def c(n):                      # O(n^2): 0 + 1 + ... + (n-1) = n(n-1)/2
    return sum(1 for i in range(n) for j in range(i))

print(a([1, 2, 3]), b(1_000_000), c(100))
```

## Yashirin sikllar

Bitta satr ham O(n) bo'lishi mumkin. Python amallarining narxi:

| Amal | `list` | `dict` / `set` | `deque` |
| --- | --- | --- | --- |
| indeks yoki kalit bo'yicha olish | O(1) | O(1) | O(n) o'rtada |
| `x in ...` | O(n) | O(1) | O(n) |
| oxiriga qo'shish | O(1) | O(1) | O(1) |
| boshiga qo'shish, `pop(0)` | O(n) | — | O(1) |
| kesim `a[i:j]` | O(j − i) | — | — |

```python run
def umumiy(a, b):              # ko'rinishi O(n), aslida O(n * m)
    return [x for x in a if x in b]

def umumiy_tez(a, b):          # O(n + m)
    b = set(b)
    return [x for x in a if x in b]

print(umumiy([1, 2, 3], [2, 3, 4]) == umumiy_tez([1, 2, 3], [2, 3, 4]))
```

Rekursiyada kesim uzatish (`f(a[1:])`) ham shunday tuzoq: har chaqiruv nusxa oladi va O(n) O(n²) ga aylanadi. Kesim o'rniga indeks uzating.

## O'rtacha, eng yomon va amortizatsiyalangan

- `dict` dan olish **o'rtacha** O(1), barcha kalitlar to'qnashsa, eng yomon holat O(n).
- `list.append` **amortizatsiyalangan** O(1): ba'zan ro'yxat kattaroq joyga ko'chiriladi, bu O(n). Lekin zaxira bilan ko'chirilgani uchun bir amalga o'rtacha narx o'zgarmas.

```python run
import sys
a, hajm, kochish = [], 0, 0
for i in range(10_000):
    a.append(i)
    if sys.getsizeof(a) != hajm:
        hajm = sys.getsizeof(a)
        kochish += 1
print("10000 ta append, xotira kengayishi 100 martadan kam:", kochish < 100)
```

## Xotira murakkabligi

Qo'shimcha xotira ham baholanadi. Teskari aylantirish: `a[::-1]` O(n) xotira, `a.reverse()` O(1). Rekursiya chaqiruvlar stekini egallaydi: chuqurligi `n` bo'lsa, O(n) xotira.

Ko'p masalada vaqt va xotira almashtiriladi: lug'at qo'shib, O(n²) ni O(n) ga tushirasiz, evaziga O(n) xotira ketadi. Suhbatda buni o'zingiz aytsangiz, yaxshi taassurot qoldiradi.

## Suhbatda qanday javob berish

"Vaqt O(n log n), chunki saralaymiz, keyingi sikl O(n). Xotira O(n), chunki `sorted` yangi ro'yxat yaratadi." Ya'ni: baho, **sababi**, xotira.
--- task
`eng_uzun(sonlar)` — ro'yxatdagi sonlardan tuziladigan eng uzun **ketma-ket butun sonlar** qatorining uzunligini qaytaring. Tartib muhim emas: `[100, 4, 200, 1, 3, 2]` uchun `4` (1, 2, 3, 4).

Talab: **O(n)**, saralashsiz.
--- starter
def eng_uzun(sonlar):
    return 0

print(eng_uzun([100, 4, 200, 1, 3, 2]))
print(eng_uzun([5, 5, 6]))
--- checks
import time as _t
assert "sort" not in _src, "Saralashsiz yeching: O(n) kerak."
assert eng_uzun([100, 4, 200, 1, 3, 2]) == 4, "[100, 4, 200, 1, 3, 2] uchun 4."
assert eng_uzun([]) == 0 and eng_uzun([7]) == 1, "Bo'sh ro'yxatda 0, bitta elementda 1."
assert eng_uzun([1, 1, 2, 2, 3, -1, 0]) == 5, "Takrorlar va manfiy sonlar: -1..3 uzunligi 5."
_b = _t.perf_counter()
assert eng_uzun(list(range(40000, 0, -1))) == 40000, "Katta ro'yxatda natija noto'g'ri."
assert _t.perf_counter() - _b < 1, "Juda sekin: qatorni faqat boshidan (x - 1 yo'q bo'lsa) sanang."
--- solution
def eng_uzun(sonlar):
    bor = set(sonlar)
    eng = 0
    for x in bor:
        if x - 1 in bor:
            continue
        y = x
        while y + 1 in bor:
            y += 1
        eng = max(eng, y - x + 1)
    return eng

print(eng_uzun([100, 4, 200, 1, 3, 2]))
print(eng_uzun([5, 5, 6]))
--- hints
- Sonlarni set ga soling: tekshirish O(1) bo'ladi.
- Faqat x - 1 to'plamda bo'lmagan sonlardan boshlab sanang, shunda har element ko'pi bilan ikki marta ko'riladi.
--- expected
4
2
--- task
`boshqalar(sonlar)` — `i`-o'rinda `sonlar[i]` dan **boshqa** barcha elementlar ko'paytmasi turgan ro'yxat qaytaring: `[1, 2, 3, 4]` → `[24, 12, 8, 6]`.

Talab: O(n) va **bo'lish amalisiz** (ro'yxatda nol bo'lishi mumkin).
--- starter
def boshqalar(sonlar):
    return list(sonlar)

print(boshqalar([1, 2, 3, 4]))
print(boshqalar([0, 5, 2]))
--- checks
import time as _t
assert "/" not in _src, "Bo'lish amalisiz yeching."
assert boshqalar([1, 2, 3, 4]) == [24, 12, 8, 6], f"Natija: {boshqalar([1, 2, 3, 4])}"
assert boshqalar([0, 5, 2]) == [10, 0, 0] and boshqalar([0, 0, 3]) == [0, 0, 0], "Nollar bilan ham to'g'ri ishlasin."
assert boshqalar([9]) == [1], "Bitta elementda bo'sh ko'paytma: 1."
_a = [1, -1] * 5000
_b = _t.perf_counter(); boshqalar(_a)
assert _t.perf_counter() - _b < 0.5, "Juda sekin: ichma-ich sikl ishlatmang."
--- solution
def boshqalar(sonlar):
    natija, chap = [], 1
    for x in sonlar:
        natija.append(chap)
        chap *= x
    ong = 1
    for i in range(len(sonlar) - 1, -1, -1):
        natija[i] *= ong
        ong *= sonlar[i]
    return natija

print(boshqalar([1, 2, 3, 4]))
print(boshqalar([0, 5, 2]))
--- hints
- Javob = chapdagilar ko'paytmasi × o'ngdagilar ko'paytmasi.
- Birinchi yurishda chap ko'paytmani yozing, ikkinchisida o'ngdan kelib ko'paytiring.
--- expected
[24, 12, 8, 6]
[10, 0, 0]
