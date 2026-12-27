**Graf** — tugunlar va ular orasidagi bog'lanishlar. Yo'l xaritasi, ijtimoiy tarmoq, paketlar bog'liqligi, vazifalar tartibi — hammasi graf. Ko'p masala "bu graf ekan" deb payqagan zahoti yarim yechiladi.

## Tasvirlash

Odatdagi usul — qo'shnilar ro'yxati, ya'ni lug'at:

```python run
from collections import defaultdict

def graf_yasa(juftlar, yonaltirilgan=False):
    g = defaultdict(list)
    for a, b in juftlar:
        g[a].append(b)
        if not yonaltirilgan:
            g[b].append(a)
    return dict(g)

print(graf_yasa([("A", "B"), ("A", "C"), ("B", "D")]))
```

`V` ta tugun va `E` ta bog'lanish uchun O(V + E) xotira. Matritsa O(V²) joy oladi, faqat zich graflar uchun mos.

## Kenglik bo'yicha (BFS)

Navbat bilan ishlaydi, tugunlarni masofa bo'yicha ko'radi. Shuning uchun vaznsiz grafda **eng qisqa yo'lni** topadi:

```python run
from collections import deque

def eng_qisqa(g, a, b):
    navbat, qayerdan = deque([a]), {a: None}
    while navbat:
        t = navbat.popleft()
        if t == b:
            yol = []
            while t is not None:
                yol.append(t)
                t = qayerdan[t]
            return yol[::-1]
        for q in g.get(t, []):
            if q not in qayerdan:          # navbatga qo'yishda belgilaymiz
                qayerdan[q] = t
                navbat.append(q)
    return None

g = {"A": ["B", "C"], "B": ["D"], "C": ["E"], "D": ["F"], "E": ["F"], "F": []}
print(eng_qisqa(g, "A", "F"), eng_qisqa(g, "F", "A"))
```

Ko'p uchraydigan xato: "ko'rilgan" belgisini navbatdan **olganda** qo'yish. Unda bitta tugun navbatga ko'p marta tushadi.

## Chuqurlik bo'yicha (DFS)

Bir yo'l bo'yicha oxirigacha boradi, keyin qaytadi. Bog'langan qismlar va halqalarni topishda qulay. Rekursiya o'rniga stek ishlatilsa, chuqur grafda ham `RecursionError` chiqmaydi:

```python run
def qismlar(g):
    korilgan, natija = set(), []
    for bosh in g:
        if bosh in korilgan:
            continue
        stek, qism = [bosh], []
        korilgan.add(bosh)
        while stek:
            t = stek.pop()
            qism.append(t)
            for q in g[t]:
                if q not in korilgan:
                    korilgan.add(q)
                    stek.append(q)
        natija.append(sorted(qism))
    return natija

print(qismlar({1: [2], 2: [1], 3: [4], 4: [3, 5], 5: [4], 6: []}))
```

BFS ham, DFS ham O(V + E).

## Topologik saralash

Vazifalar bir-biriga bog'liq: `B` dan oldin `A` bajarilishi kerak. Paket o'rnatuvchilar va yig'ish tizimlari shu tartibni topadi. **Kan algoritmi**: kutadigan narsasi qolmaganlarni navbat bilan chiqarib boramiz. Hammasi chiqmasa, halqa bor:

```python run
from collections import deque

def tartib(boglik):                    # vazifa -> undan oldingilar
    kutish = {v: len(o) for v, o in boglik.items()}
    keyingilar = {v: [] for v in boglik}
    for v, oldingi in boglik.items():
        for o in oldingi:
            keyingilar[o].append(v)
    navbat = deque(v for v, n in kutish.items() if n == 0)
    natija = []
    while navbat:
        v = navbat.popleft()
        natija.append(v)
        for k in keyingilar[v]:
            kutish[k] -= 1
            if kutish[k] == 0:
                navbat.append(k)
    if len(natija) < len(boglik):
        raise ValueError("halqa bor")
    return natija

print(tartib({"deploy": ["test", "build"], "test": ["kod"], "build": ["kod"], "kod": []}))
```

Standart kutubxonada tayyori bor: `graphlib.TopologicalSorter`.

## Deykstra

Bog'lanishlar vazni har xil (masofa, narx) va **manfiy emas** bo'lsa. Navbat o'rniga uyum: doim eng yaqin tugun olinadi.

```python run
import heapq

def masofalar(g, bosh):
    eng = {bosh: 0}
    uyum = [(0, bosh)]
    while uyum:
        d, t = heapq.heappop(uyum)
        if d > eng[t]:
            continue                     # eskirgan yozuv
        for q, v in g[t].items():
            yangi = d + v
            if yangi < eng.get(q, float("inf")):
                eng[q] = yangi
                heapq.heappush(uyum, (yangi, q))
    return eng

yollar = {
    "Toshkent": {"Samarqand": 300, "Jizzax": 200},
    "Jizzax": {"Samarqand": 90},
    "Samarqand": {"Buxoro": 270},
    "Buxoro": {},
}
print(masofalar(yollar, "Toshkent"))
```

Murakkabligi O((V + E) log V). Manfiy vazn bo'lsa, Bellman–Ford kerak.

## To'r (grid) ham graf

Labirint, xarita, piksellar: tugun — katak, qo'shnilar — to'rt tomon. Alohida lug'at yasash shart emas, qo'shnilarni joyida hisoblaymiz:

```python run
def orollar(xarita):
    q, u = len(xarita), len(xarita[0])
    korilgan, soni = set(), 0
    for i in range(q):
        for j in range(u):
            if xarita[i][j] != "#" or (i, j) in korilgan:
                continue
            soni += 1
            stek = [(i, j)]
            korilgan.add((i, j))
            while stek:
                a, b = stek.pop()
                for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                    if 0 <= x < q and 0 <= y < u and xarita[x][y] == "#" and (x, y) not in korilgan:
                        korilgan.add((x, y))
                        stek.append((x, y))
    return soni

print(orollar(["##..", "...#", "#..#"]))
```

## Qaysi birini tanlash

| Savol | Usul |
| --- | --- |
| Eng kam qadam | BFS |
| Yetib borish mumkinmi, qismlar, halqa | DFS yoki BFS |
| Bog'liqlik tartibi | topologik saralash |
| Eng arzon yo'l | Deykstra |
--- task
`labirint(xarita)` — `S` dan `F` gacha **eng kam qadam** sonini qaytaring, yo'l bo'lmasa `-1`. `#` — devor, `.` — yo'l. Yurish: yuqori, past, chap, o'ng.
--- starter
from collections import deque

def labirint(xarita):
    return -1

print(labirint([
    "S.#F",
    "..#.",
    "#...",
]))
--- checks
for _x, _j in [(["S.#F", "..#.", "#..."], 7), (["SF"], 1), (["S#F"], -1), (["S..", "##.", "F.."], 6), (["F.S", "...", "..."], 2), (["#S#", "#.#", "#F#"], 2)]:
    assert labirint(_x) == _j, f"{_x}: {_j} bo'lishi kerak, hozir {labirint(_x)}."
_k = ["S" + "." * 79] + ["." * 80] * 78 + ["." * 79 + "F"]
import time as _t
_b = _t.perf_counter()
assert labirint(_k) == 158, "80x80 ochiq maydonda 158 qadam."
assert _t.perf_counter() - _b < 2, "Juda sekin: katakni navbatga qo'yish paytida ko'rilgan deb belgilang."
--- solution
from collections import deque

def labirint(xarita):
    q, u = len(xarita), len(xarita[0])
    bosh = next((i, j) for i in range(q) for j in range(u) if xarita[i][j] == "S")
    navbat, masofa = deque([bosh]), {bosh: 0}
    while navbat:
        i, j = navbat.popleft()
        if xarita[i][j] == "F":
            return masofa[i, j]
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < q and 0 <= y < u and xarita[x][y] != "#" and (x, y) not in masofa:
                masofa[x, y] = masofa[i, j] + 1
                navbat.append((x, y))
    return -1

print(labirint([
    "S.#F",
    "..#.",
    "#...",
]))
--- hints
- Eng kam qadam, vaznlar bir xil: BFS.
- masofa lug'ati ham masofani, ham ko'rilganini saqlaydi.
--- expected
7
--- task
`halqa_bormi(boglik)` — yo'naltirilgan grafda **halqa** borligini aniqlang. `boglik` modul nomidan u import qiladigan modullarga lug'at. Lug'at kaliti bo'lmagan nom ham uchrashi mumkin (tashqi kutubxona).

`A → B`, `A → C`, `B → D`, `C → D` halqa **emas**: `D` ga ikki yo'l bilan kelinadi xolos.
--- starter
def halqa_bormi(boglik):
    return False

print(halqa_bormi({"a": ["b"], "b": ["c"], "c": ["a"]}))
print(halqa_bormi({"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}))
--- checks
for _g, _j in [({"a": ["b"], "b": ["c"], "c": ["a"]}, True), ({"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}, False), ({}, False), ({"a": ["a"]}, True), ({"a": ["os"], "b": ["a", "os"]}, False), ({"x": [], "a": ["b"], "b": ["a"]}, True), ({"a": ["b"], "c": ["a", "d"], "d": ["c"]}, True)]:
    assert halqa_bormi(_g) is _j, f"{_g}: {_j} bo'lishi kerak."
--- solution
def halqa_bormi(boglik):
    yolda, tugagan = set(), set()

    def yur(t):
        if t in yolda:
            return True
        if t in tugagan:
            return False
        yolda.add(t)
        if any(yur(q) for q in boglik.get(t, [])):
            return True
        yolda.remove(t)
        tugagan.add(t)
        return False

    return any(yur(t) for t in boglik)

print(halqa_bormi({"a": ["b"], "b": ["c"], "c": ["a"]}))
print(halqa_bormi({"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}))
--- hints
- Ikki xil belgi kerak: "hozirgi yo'lda" va "to'liq tekshirilgan".
- DFS paytida hozirgi yo'ldagi tugunga qaytib kelsangiz, halqa bor.
--- expected
True
False
