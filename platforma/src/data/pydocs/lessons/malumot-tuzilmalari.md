Python'da ko'p tuzilma tayyor. Lekin suhbatda ularni **qo'lda yozish** so'raladi: bu xotira, havola va rekursiyani tushunishingizni ko'rsatadi. Daraxtlar esa haqiqiy hayotda ham bor: fayl tizimi, HTML, JSON, ma'lumotlar bazasi indeksi.

## Stek va navbat

- **Stek** (LIFO): oxirgi kirgan birinchi chiqadi. Python'da oddiy `list`: `append` va `pop`.
- **Navbat** (FIFO): birinchi kirgan birinchi chiqadi. `collections.deque`: `append` va `popleft`.

Stekning klassik masalasi — qavslar muvozanati. Muharrirlar va parserlar shunday ishlaydi:

```python run
def muvozanat(matn):
    juft = {")": "(", "]": "[", "}": "{"}
    stek = []
    for b in matn:
        if b in juft.values():
            stek.append(b)
        elif b in juft and (not stek or stek.pop() != juft[b]):
            return False
    return not stek

print([muvozanat(m) for m in ("{[()]}", "(]", "((", "")])
```

**Monoton stek** "o'ngdagi birinchi kattaroq element" turidagi savollarni O(n) da yechadi: har element stekka bir marta kiradi va bir marta chiqadi.

```python run
def keyingi_katta(a):
    natija, stek = [None] * len(a), []
    for i, x in enumerate(a):
        while stek and a[stek[-1]] < x:
            natija[stek.pop()] = x
        stek.append(i)
    return natija

print(keyingi_katta([2, 1, 5, 3, 4]))
```

## Bog'langan ro'yxat

Har tugun qiymat va keyingisiga havola saqlaydi. Ma'lum joyga qo'shish O(1), lekin indeks bo'yicha olish O(n).

```python run
class Tugun:
    def __init__(self, qiymat, keyingi=None):
        self.qiymat, self.keyingi = qiymat, keyingi

def yasa(a):
    bosh = None
    for x in reversed(a):
        bosh = Tugun(x, bosh)
    return bosh

def royxat(t):
    natija = []
    while t:
        natija.append(t.qiymat)
        t = t.keyingi
    return natija

def teskari(t):
    oldingi = None
    while t:
        t.keyingi, oldingi, t = oldingi, t, t.keyingi
    return oldingi

print(royxat(teskari(yasa([1, 2, 3]))))
```

`teskari` dagi tartib muhim: `t.keyingi` avval o'zgaradi, `t` oxirida. O'ng tomon to'liq hisoblab olingani uchun bu bitta satrga sig'adi.

**Sekin va tez ko'rsatkich**: biri bir qadam, ikkinchisi ikki qadam yuradi. Halqa bo'lsa, ular uchrashadi:

```python run
class T:
    keyingi = None

def halqa_bor(t):
    sekin = tez = t
    while tez and tez.keyingi:
        sekin, tez = sekin.keyingi, tez.keyingi.keyingi
        if sekin is tez:
            return True
    return False

a, b, c = T(), T(), T()
a.keyingi, b.keyingi = b, c
print(halqa_bor(a))
c.keyingi = b
print(halqa_bor(a))
```

## Ikkilik daraxt

Har tugunda ko'pi bilan ikki farzand. Deyarli barcha masalalar bir xil fikr bilan yechiladi: **chap va o'ng uchun javobni bilsam, o'zim uchun qanday topaman?**

```python run
from collections import deque

class D:
    def __init__(self, q, chap=None, ong=None):
        self.q, self.chap, self.ong = q, chap, ong

ildiz = D(4, D(2, D(1), D(3)), D(6))

def balandlik(t):
    return 0 if t is None else 1 + max(balandlik(t.chap), balandlik(t.ong))

def ichki(t):                                # chap, o'zi, o'ng (in-order)
    if t:
        yield from ichki(t.chap)
        yield t.q
        yield from ichki(t.ong)

def qavatlar(t):                             # kenglik bo'yicha
    navbat, natija = deque([t] if t else []), []
    while navbat:
        natija.append([x.q for x in navbat])
        for _ in range(len(navbat)):
            x = navbat.popleft()
            navbat.extend(f for f in (x.chap, x.ong) if f)
    return natija

print(balandlik(ildiz), list(ichki(ildiz)), qavatlar(ildiz))
```

## Ikkilik qidiruv daraxti (BST)

Qoida: chapdagi **barcha** qiymatlar kichik, o'ngdagi **barchasi** katta. Ichki tartibda aylanish saralangan natija beradi. Qidirish va qo'shish O(h), `h` — balandlik.

Muvozanatli daraxtda `h = log n`. Saralangan ma'lumot ketma-ket qo'shilsa, daraxt zanjirga aylanadi va O(n) bo'ladi. Shuning uchun amalda o'zini muvozanatlaydigan turlari (AVL, qizil-qora) va bazalarda **B-daraxt** ishlatiladi.

## Trie

Matnlarni umumiy boshlanmasi bo'yicha saqlaydi. Avtoto'ldirish uchun qulay: qidiruv narxi so'zlar soniga emas, **so'z uzunligiga** bog'liq.

```python run
class Trie:
    def __init__(self):
        self.ildiz = {}
    def qosh(self, soz):
        t = self.ildiz
        for b in soz:
            t = t.setdefault(b, {})
        t["$"] = True                        # so'z shu yerda tugaydi
    def bilan(self, bosh):
        t = self.ildiz
        for b in bosh:
            if b not in t:
                return []
            t = t[b]
        natija = []
        def yur(t, yol):
            for b, x in t.items():
                if b == "$":
                    natija.append(yol)
                else:
                    yur(x, yol + b)
        yur(t, bosh)
        return sorted(natija)

t = Trie()
for s in ("kitob", "kitobxon", "kino", "olma"):
    t.qosh(s)
print(t.bilan("ki"), t.bilan("kitob"), t.bilan("z"))
```

## Xesh-jadval qanday ishlaydi

`dict` kalitning `hash()` qiymatidan katak raqamini topadi. Ikki kalit bitta katakka tushsa — **to'qnashuv**: boshqa katak sinaladi yoki katakda ro'yxat saqlanadi. Jadval to'lib borsa, kattalashtirilib, qayta joylashtiriladi. Shu sabab kalit xeshlanadigan bo'lishi va o'zgarmasligi shart.
--- task
Ikkilik qidiruv daraxti `BST` klassini yozing:

- `qosh(x)` — qo'shadi, takrorni e'tiborsiz qoldiradi;
- `x in daraxt` — bor-yo'qligi, O(h);
- `for x in daraxt` — o'sish tartibida;
- `len(daraxt)` — elementlar soni.

`list`, `set` yoki `sorted` ga yashirmang: tugunlar bilan ishlang.
--- starter
class Tugun:
    def __init__(self, q):
        self.q = q
        self.chap = None
        self.ong = None

class BST:
    def __init__(self, qiymatlar=()):
        self.ildiz = None
        self.soni = 0
        for x in qiymatlar:
            self.qosh(x)

    def qosh(self, x):
        pass

    def __contains__(self, x):
        return False

    def __iter__(self):
        return iter(())

    def __len__(self):
        return self.soni

d = BST([5, 2, 8, 2, 9])
print(list(d), len(d), 8 in d, 7 in d)
--- checks
assert not any(s in _src for s in ("sorted(", "set(", ".sort")), "Daraxt tugunlari bilan ishlang."
_d = BST([5, 2, 8, 2, 9, 1, 3, 7])
assert list(_d) == [1, 2, 3, 5, 7, 8, 9], f"Aylanish o'sish tartibida bo'lsin: {list(_d)}"
assert len(_d) == 7, "Takror qo'shilganda soni oshmasin."
assert all(x in _d for x in (1, 5, 9)) and not any(x in _d for x in (0, 4, 10)), "in noto'g'ri ishlayapti."
assert _d.ildiz.q == 5 and _d.ildiz.chap.q == 2 and _d.ildiz.ong.q == 8, "Ildiz birinchi qo'shilgan qiymat, kichigi chapda, kattasi o'ngda."
assert list(BST()) == [] and len(BST()) == 0 and 1 not in BST(), "Bo'sh daraxt ham ishlasin."
--- solution
class Tugun:
    def __init__(self, q):
        self.q = q
        self.chap = None
        self.ong = None

class BST:
    def __init__(self, qiymatlar=()):
        self.ildiz = None
        self.soni = 0
        for x in qiymatlar:
            self.qosh(x)

    def qosh(self, x):
        if self.ildiz is None:
            self.ildiz = Tugun(x)
            self.soni = 1
            return
        t = self.ildiz
        while x != t.q:
            tomon = "chap" if x < t.q else "ong"
            keyingi = getattr(t, tomon)
            if keyingi is None:
                setattr(t, tomon, Tugun(x))
                self.soni += 1
                return
            t = keyingi

    def __contains__(self, x):
        t = self.ildiz
        while t and t.q != x:
            t = t.chap if x < t.q else t.ong
        return t is not None

    def __iter__(self):
        def yur(t):
            if t:
                yield from yur(t.chap)
                yield t.q
                yield from yur(t.ong)
        return yur(self.ildiz)

    def __len__(self):
        return self.soni

d = BST([5, 2, 8, 2, 9])
print(list(d), len(d), 8 in d, 7 in d)
--- hints
- Qo'shishda ildizdan boshlab, x kichik bo'lsa chapga, katta bo'lsa o'ngga yuring, bo'sh joyga tugun qo'ying.
- Aylanish uchun ichki generator: yield from chap, yield o'zi, yield from o'ng.
--- expected
[2, 5, 8, 9] 4 True False
--- task
`togri_bst(ildiz)` — ikkilik daraxt haqiqatan BST ekanini tekshiring. Tuzoq: har tugunni faqat o'z farzandlari bilan solishtirish **yetarli emas**. Qiymatlar takrorlanmasin.
--- starter
class D:
    def __init__(self, q, chap=None, ong=None):
        self.q, self.chap, self.ong = q, chap, ong

def togri_bst(t):
    return True

print(togri_bst(D(5, D(3), D(8))))
print(togri_bst(D(5, D(3, None, D(6)), D(8))))      # 6 > 5, lekin chap tomonda
--- checks
assert togri_bst(None) is True and togri_bst(D(1)) is True, "Bo'sh daraxt va bitta tugun — to'g'ri BST."
assert togri_bst(D(5, D(3, D(1), D(4)), D(8, D(6)))) is True, "Bu daraxt to'g'ri BST."
assert togri_bst(D(5, D(6))) is False, "Chapda katta qiymat bor."
assert togri_bst(D(5, D(3, None, D(6)), D(8))) is False, "6 soni 5 ning chap tomonida: chegarani pastga uzating."
assert togri_bst(D(5, None, D(8, D(4)))) is False, "4 soni 5 ning o'ng tomonida."
assert togri_bst(D(5, D(5))) is False, "Takror qiymat bo'lmasin."
assert togri_bst(D(0, D(-1), D(1))) is True, "Nol chegara bo'lganda ham to'g'ri ishlasin (is not None)."
--- solution
class D:
    def __init__(self, q, chap=None, ong=None):
        self.q, self.chap, self.ong = q, chap, ong

def togri_bst(t, past=None, yuqori=None):
    if t is None:
        return True
    if past is not None and t.q <= past:
        return False
    if yuqori is not None and t.q >= yuqori:
        return False
    return togri_bst(t.chap, past, t.q) and togri_bst(t.ong, t.q, yuqori)

print(togri_bst(D(5, D(3), D(8))))
print(togri_bst(D(5, D(3, None, D(6)), D(8))))      # 6 > 5, lekin chap tomonda
--- hints
- Har tugunga ruxsat etilgan (past, yuqori) oraliqni uzating.
- Boshqa yo'l: ichki tartibda aylaning, har qiymat oldingisidan katta bo'lsin.
--- expected
True
False
