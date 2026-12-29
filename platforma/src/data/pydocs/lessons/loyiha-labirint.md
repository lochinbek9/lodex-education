Navigator, o'yindagi raqib va ombor roboti bitta masalani yechadi: A nuqtadan B ga eng yaxshi yo'l. Bu loyihada avval qadamlar soni bo'yicha eng qisqa yo'lni, keyin har katakning o'z narxi bor xaritada eng arzon yo'lni topasiz.

## Xarita — bu graf

Har katak grafning tuguni, yonma-yon ochiq kataklar orasida qirra bor. Alohida graf tuzish shart emas, qo'shnilarni kerak bo'lganda hisoblaymiz:

```python run
xarita = ["S.#.",
          "..#F",
          "#..."]

def qoshnilar(q, u):
    for dq, du in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        yq, yu = q + dq, u + du
        if 0 <= yq < len(xarita) and 0 <= yu < len(xarita[0]) and xarita[yq][yu] != "#":
            yield yq, yu

print(list(qoshnilar(0, 0)))
print(list(qoshnilar(1, 1)))
```

Chegara tekshiruvi devor tekshiruvidan **oldin** turishi shart. Yuqori chegarada `xarita[-1]` xato bermaydi, jimgina oxirgi qatorni qaytaradi, va robot xaritaning narigi tomoniga «sakrab» o'tadi.

## BFS nega eng qisqa yo'lni topadi

Suvga tosh tashlansa, to'lqin teng tarqaladi. BFS ham avval 1 qadamlik, keyin 2 qadamlik, keyin 3 qadamlik kataklarni ko'radi. Shuning uchun finishga **birinchi yetgan** yo'l eng qisqasi.

```python run
from collections import deque

xarita = ["S..#",
          ".#..",
          "...F"]
masofa = {(0, 0): 0}
navbat = deque([(0, 0)])
while navbat:
    q, u = navbat.popleft()
    for yq, yu in ((q + 1, u), (q - 1, u), (q, u + 1), (q, u - 1)):
        if 0 <= yq < 3 and 0 <= yu < 4 and xarita[yq][yu] != "#" and (yq, yu) not in masofa:
            masofa[yq, yu] = masofa[q, u] + 1
            navbat.append((yq, yu))

for q in range(3):
    print(*(masofa.get((q, u), "#") for u in range(4)))
```

Navbat uchun `list.pop(0)` ishlatilmaydi: u qolgan hamma elementni suradi, `O(n)`. `deque.popleft()` esa `O(1)`.

## Yo'lni tiklash

Masofa yetarli emas, yo'lning o'zi kerak. Har katakka **qayerdan kelganimizni** yozib boramiz: `oldingi[qoshni] = katak`. Finishdan orqaga yurib, ro'yxatni teskari qilamiz. Shu lug'at «bu katakda bo'lganmizmi?» savoliga ham javob beradi.

## Kataklar narxi har xil bo'lsa

Qum, tepalik yoki tirbandlik bor xaritada eng kam qadamli yo'l eng arzoni bo'lmasligi mumkin. BFS bu yerda xato javob beradi, chunki to'lqin endi bir tekis tarqalmaydi. **Deykstra** algoritmi navbatdan eng ko'p kutganni emas, hozircha eng **arzonini** oladi. Buning uchun `heapq` kerak:

```python run
import heapq

navbat = []
for narx, katak in ((7, "tepalik"), (2, "yo'l"), (4, "qum")):
    heapq.heappush(navbat, (narx, katak))
print([heapq.heappop(navbat) for _ in range(3)])
```

Qoida: narxlar bir xil bo'lsa, BFS; har xil va musbat bo'lsa, Deykstra; manfiy narx bo'lsa, ikkalasi ham to'g'ri kelmaydi.

## Kengaytirish

- yo'lni xaritada `*` bilan chizib ko'rsatish;
- bir necha nuqtadan o'tadigan yo'l;
- A* algoritmi: finishgacha qolgan masofani ham hisobga olib, ko'rilgan kataklar sonini solishtirish.
--- task
`yol_top(xarita)` ni yozing: `S` dan `F` gacha eng qisqa yo'lni `(qator, ustun)` ro'yxati qilib qaytarsin (S va F ham kiradi). `#` — devor, faqat 4 tomonga yurish mumkin. Yo'l bo'lmasa `None`.
--- starter
from collections import deque


def topish(xarita, belgi):
    for q, satr in enumerate(xarita):
        if belgi in satr:
            return q, satr.index(belgi)


def yol_top(xarita):
    boshi, oxiri = topish(xarita, "S"), topish(xarita, "F")


xarita = [
    "S.#.",
    "..#F",
    "#...",
]
print(yol_top(xarita))
--- checks
def _tek(x, uz):
    y = yol_top(x)
    assert isinstance(y, list), f"Ro'yxat qaytishi kerak, sizda {type(y).__name__}."
    y = [tuple(k) for k in y]
    assert y[0] == topish(x, "S") and y[-1] == topish(x, "F"), "Yo'l S dan boshlanib, F da tugashi kerak."
    for (a, b), (c, d) in zip(y, y[1:]):
        assert abs(a - c) + abs(b - d) == 1, f"({a}, {b}) dan ({c}, {d}) ga bir qadamda o'tib bo'lmaydi."
    assert all(x[a][b] != "#" for a, b in y), "Yo'l devordan o'tib ketdi."
    assert len(y) == uz, f"Eng qisqa yo'l {uz} katak, sizda {len(y)}."
_tek(["S.#.", "..#F", "#..."], 7)
_tek(["SF"], 2)
_tek(["S....", ".###.", ".#F..", ".###.", "....."], 9)
_tek(["S" + "." * 60] + ["." * 61] * 58 + ["." * 60 + "F"], 120)
assert yol_top(["S#F"]) is None, "Yo'l bo'lmasa, None qaytsin."
--- solution
from collections import deque


def topish(xarita, belgi):
    for q, satr in enumerate(xarita):
        if belgi in satr:
            return q, satr.index(belgi)


def yol_top(xarita):
    boshi, oxiri = topish(xarita, "S"), topish(xarita, "F")
    oldingi = {boshi: None}
    navbat = deque([boshi])
    while navbat:
        katak = navbat.popleft()
        if katak == oxiri:
            yol = []
            while katak is not None:
                yol.append(katak)
                katak = oldingi[katak]
            return yol[::-1]
        q, u = katak
        for dq, du in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            yq, yu = q + dq, u + du
            if not (0 <= yq < len(xarita) and 0 <= yu < len(xarita[0])):
                continue
            if xarita[yq][yu] == "#" or (yq, yu) in oldingi:
                continue
            oldingi[(yq, yu)] = katak
            navbat.append((yq, yu))
    return None


xarita = [
    "S.#.",
    "..#F",
    "#...",
]
print(yol_top(xarita))
--- hints
- while navbat: katak = navbat.popleft(). Agar katak == oxiri bo'lsa, yo'lni tiklang.
- Qo'shni katak: chegaradan chiqmasin, devor bo'lmasin va oldingi lug'atida bo'lmasin.
- Tiklash: katak None bo'lguncha yol.append(katak); katak = oldingi[katak], oxirida yol[::-1].
- Navbat bo'shab qolsa, yo'l yo'q: return None.
--- expected
[(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (2, 3), (1, 3)]
--- task
Xaritada raqam — katakka **kirish** narxi (1–9), `#` — devor. `eng_arzon(xarita)` chap yuqori burchakdan o'ng pastki burchakkacha eng kam umumiy narxni qaytarsin. Boshlang'ich katak narxi hisoblanmaydi. Yo'l bo'lmasa `None`.
--- starter
import heapq


def eng_arzon(xarita):
    return 0


print(eng_arzon(["119", "919", "911"]))
--- checks
assert eng_arzon(["119", "919", "911"]) == 4, f"Kutilgan 4, sizda {eng_arzon(['119', '919', '911'])}."
assert eng_arzon(["191", "111"]) == 3, "Oddiy xarita noto'g'ri."
assert eng_arzon(["1911", "1#11", "1111"]) == 5, "Devorni aylanib o'tish kerak."
assert eng_arzon(["1991", "1111"]) == 4, "Kam qadamli emas, arzon yo'l kerak."
assert eng_arzon(["5"]) == 0, "Bitta katakda yurish shart emas: 0."
assert eng_arzon(["1#1", "##1"]) is None, "Yo'l bo'lmasa, None qaytsin."
assert eng_arzon(["1" * 60] * 60) == 118, "Katta xaritada ham ishlashi kerak."
--- solution
import heapq


def eng_arzon(xarita):
    qator, ustun = len(xarita), len(xarita[0])
    narx = {(0, 0): 0}
    navbat = [(0, 0, 0)]                       # (jami narx, qator, ustun)
    while navbat:
        jami, q, u = heapq.heappop(navbat)
        if (q, u) == (qator - 1, ustun - 1):
            return jami
        if jami > narx[q, u]:                  # eskirgan yozuv: arzonrog'i topilgan
            continue
        for yq, yu in ((q + 1, u), (q - 1, u), (q, u + 1), (q, u - 1)):
            if not (0 <= yq < qator and 0 <= yu < ustun) or xarita[yq][yu] == "#":
                continue
            yangi = jami + int(xarita[yq][yu])
            if yangi < narx.get((yq, yu), float("inf")):
                narx[yq, yu] = yangi
                heapq.heappush(navbat, (yangi, yq, yu))
    return None


print(eng_arzon(["119", "919", "911"]))
--- hints
- Navbatga (jami narx, qator, ustun) kortejini qo'ying: heapq uni birinchi element bo'yicha tartiblaydi.
- Har katak uchun hozirgacha topilgan eng kam narxni lug'atda saqlang. Yangi narx kichikroq bo'lsagina yozing va navbatga qo'shing.
- Navbatdan finish chiqqan zahoti javob tayyor. Unga birinchi marta yetganda emas.
--- expected
4
