**Yopilma** (closure) — o'zini o'rab turgan funksiya o'zgaruvchilarini, o'sha funksiya tugagandan keyin ham, eslab qoladigan funksiya. Unga bosqichma-bosqich kelamiz.

## Ichki funksiya

Funksiya ichida boshqa funksiya ta'riflash mumkin. Ichki funksiya tashqisining o'zgaruvchilarini ko'radi:

```python run
def xabar_yubor(matn):
    def uzatkich():
        print(matn)          # tashqi funksiya o'zgaruvchisi
    uzatkich()

xabar_yubor("Sinov xabari")
```

Python funksiyalari — obyekt, demak ichki funksiyani chaqirmasdan, o'zini **qaytarish** mumkin:

```python run
def xabar_tayyorla(matn):
    def uzatkich():
        print(matn)
    return uzatkich          # qavssiz

f = xabar_tayyorla("Quyoshga qadar!")
del xabar_tayyorla           # tashqi funksiya endi yo'q
f()                          # matn esa saqlanib qolgan
```

`xabar_tayyorla` tugagan, hatto o'chirilgan, lekin `matn` yo'qolmadi. Yopilma uchun uch shart kerak: ichki funksiya bor, u tashqi o'zgaruvchidan foydalanadi, tashqi funksiya uni qaytaradi.

## Qiymat qayerda saqlanadi

Eslab qolingan o'zgaruvchilar **katakchalarda** (cell) turadi, ularni ko'rish mumkin:

```python run
def daraja(n):
    def hisobla(x):
        return x ** n
    return hisobla

kvadrat, kub = daraja(2), daraja(3)
print(kvadrat(5), kub(5))
print(kvadrat.__code__.co_freevars, kvadrat.__closure__[0].cell_contents, kub.__closure__[0].cell_contents)
```

Tashqi funksiyaning har bir chaqiruvi **yangi** katakchalar yaratadi, shuning uchun `kvadrat` va `kub` bir-biriga xalaqit bermaydi.

## nonlocal

Tashqi o'zgaruvchini o'qish mumkin, lekin unga qiymat berilsa, Python yangi **mahalliy** o'zgaruvchi yaratadi. Farqni solishtiring:

```python run
def nonlocalsiz(son):
    def ichki():
        son = 3              # yangi mahalliy o'zgaruvchi
        print(son, end=" ")
    ichki()
    print(son)

def nonlocal_bilan(son):
    def ichki():
        nonlocal son         # tashqisining o'zi
        son = 3
        print(son, end=" ")
    ichki()
    print(son)

nonlocalsiz(9)
nonlocal_bilan(9)
```

`son += 1` ham qiymat berish hisoblanadi, shuning uchun `nonlocal` siz xato chiqadi:

```python run error
def hisoblagich():
    n = 0
    def oshir():
        n += 1
        return n
    return oshir

hisoblagich()()
```

Ro'yxatga `append` qilish esa qiymat berish emas, u `nonlocal` siz ishlaydi.

## Holatli funksiya

Yopilma global o'zgaruvchisiz holat saqlaydi. Tashqaridan uni tasodifan buzib bo'lmaydi:

```python run
def ortacha_hisobla():
    jami = soni = 0
    def qosh(qiymat):
        nonlocal jami, soni
        jami += qiymat
        soni += 1
        return jami / soni
    return qosh

harorat = ortacha_hisobla()
print(harorat(20), harorat(30), harorat(25))
print(ortacha_hisobla()(100))      # mustaqil holat
```

Bitta holatni bir nechta funksiya bo'lishishi ham mumkin:

```python run
def hisob_och(qoldiq=0):
    def kirim(summa):
        nonlocal qoldiq
        qoldiq += summa
        return qoldiq
    def chiqim(summa):
        nonlocal qoldiq
        if summa > qoldiq:
            raise ValueError("mablag' yetarli emas")
        qoldiq -= summa
        return qoldiq
    return kirim, chiqim

kirim, chiqim = hisob_och(100)
print(kirim(50), chiqim(120))
```

## Kech bog'lanish

Yopilma qiymatni emas, **o'zgaruvchini** saqlaydi. Siklda yaratilgan funksiyalar bitta `i` ni bo'lishadi va uning oxirgi qiymatini ko'radi:

```python run
xato = [lambda: i for i in range(3)]
print([f() for f in xato])

standart = [lambda i=i: i for i in range(3)]        # 1-yechim: standart qiymat

def yarat(i):                                       # 2-yechim: alohida soha
    return lambda: i
soha = [yarat(i) for i in range(3)]
print([f() for f in standart], [f() for f in soha])
```

## Yopilma yoki klass

| Yopilma | Klass |
| --- | --- |
| bitta-ikkita amal, oz holat | ko'p metod, ko'p holat |
| holat yashirin | holatni ko'rish va sinash oson |
| qisqa yozuv | meros, `__repr__`, serializatsiya |

Yopilmaning eng muhim qo'llanishi — [dekoratorlar](/python/dekoratorlar): ular o'ralgan funksiyani aynan shu yo'l bilan eslab qoladi.
--- task
`kopaytiruvchi(n)` funksiyasini yozing. U berilgan sonni `n` ga ko'paytiradigan **funksiya** qaytarsin.
--- starter
def kopaytiruvchi(n):
    return n

besh = kopaytiruvchi(5)
# Tayyor bo'lgach, izohni olib tashlang:
# print(besh(9))
# print(kopaytiruvchi(3)(7))
--- checks
assert callable(kopaytiruvchi(2)), "kopaytiruvchi funksiya qaytarishi kerak, son emas."
assert kopaytiruvchi(5)(9) == 45 and kopaytiruvchi(3)(7) == 21, "Qaytgan funksiya sonni n ga ko'paytirishi kerak."
_a, _b = kopaytiruvchi(2), kopaytiruvchi(10)
assert (_a(4), _b(4)) == (8, 40), "Har bir funksiya o'z n qiymatini saqlashi kerak."
assert _out.split() == ["45", "21"], "print satrlari oldidagi izoh belgisini olib tashlang."
--- solution
def kopaytiruvchi(n):
    def kopaytir(son):
        return son * n
    return kopaytir

besh = kopaytiruvchi(5)
print(besh(9))
print(kopaytiruvchi(3)(7))
--- hints
- Ichida def kopaytir(son): yarating, u son * n qaytarsin.
- Oxirida return kopaytir: qavssiz.
--- expected
45
21
--- task
`cheklovchi(limit, davr, soat)` — so'rovlarni cheklaydigan funksiya qaytarsin (rate limiter). Qaytgan `ruxsat(kim)`:

- oxirgi `davr` soniyada shu `kim` `limit` tadan kam ruxsat olgan bo'lsa, `True` va urinish hisobga olinadi;
- aks holda `False`, rad etilgani hisobga **olinmaydi**.

Har foydalanuvchi alohida. Hozirgi vaqt `soat()` dan olinadi. Klass va `global` ishlatmang: holat yopilmada tursin.
--- starter
def cheklovchi(limit, davr, soat):
    def ruxsat(kim):
        return True
    return ruxsat

vaqt = [0]
r = cheklovchi(2, 10, lambda: vaqt[0])
print(r("ali"), r("ali"), r("ali"), r("vali"))
vaqt[0] = 10
print(r("ali"))
--- checks
assert "class " not in _src and "global " not in _src, "Klass va global siz, yopilma bilan yeching."
_v = [0]
_r = cheklovchi(2, 10, lambda: _v[0])
assert [_r("a"), _r("a"), _r("a"), _r("b")] == [True, True, False, True], "limit=2: uchinchi so'rov rad etilsin, boshqa foydalanuvchiga ta'sir qilmasin."
_v[0] = 9
assert _r("a") is False, "9-soniyada davr hali tugamagan."
_v[0] = 10
assert [_r("a"), _r("a"), _r("a")] == [True, True, False], "10-soniyada eski urinishlar davrdan chiqadi, rad etilganlar hisoblanmaydi."
_v[0] = 0
_q = cheklovchi(1, 5, lambda: _v[0])
_q("a"); _v[0] = 4; _q2 = cheklovchi(1, 5, lambda: _v[0])
assert _q2("a") is True, "Ikki cheklovchi bir-biridan mustaqil bo'lsin."
_v[0] = 5
assert _q("a") is True, "Davr = 5: 5-soniyada yana ruxsat."
--- solution
def cheklovchi(limit, davr, soat):
    urinishlar = {}

    def ruxsat(kim):
        hozir = soat()
        yaqin = [t for t in urinishlar.get(kim, []) if hozir - t < davr]
        mumkin = len(yaqin) < limit
        if mumkin:
            yaqin.append(hozir)
        urinishlar[kim] = yaqin
        return mumkin
    return ruxsat

vaqt = [0]
r = cheklovchi(2, 10, lambda: vaqt[0])
print(r("ali"), r("ali"), r("ali"), r("vali"))
vaqt[0] = 10
print(r("ali"))
--- hints
- Yopilmada {kim: [vaqtlar]} lug'atini saqlang.
- Har chaqiruvda hozir - t < davr bo'lmaganlarini tashlab yuboring.
--- expected
True True False True
True
