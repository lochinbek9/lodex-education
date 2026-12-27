**Funksiya** — nomlangan, qayta ishlatiladigan kod bo'lagi. U dasturni mustaqil qismlarga bo'ladi: har birini alohida tushunish, sinash va o'zgartirish mumkin. Funksiyaning nomi, parametrlari va natijasi boshqa dasturchilar uchun **interfeys** bo'lib xizmat qiladi.

```python run
def yuza(eni, boyi):
    """To'g'ri to'rtburchak yuzini qaytaradi."""
    return eni * boyi

print(yuza(3, 4))
print(yuza)          # qavssiz: funksiya obyektining o'zi
```

`def` funksiya obyektini yaratib, uni nomga bog'laydi. Ichidagi kod faqat **chaqirilganda** bajariladi.

## Parametr va argument

**Parametr** — ta'rifdagi nom, **argument** — chaqiruvda berilgan qiymat. Argumentlar o'rni yoki nomi bo'yicha beriladi:

```python run
def xat(kimga, mavzu, muhim=False):
    belgi = "[!] " if muhim else ""
    print(f"{belgi}{kimga}: {mavzu}")

xat("Karimova", "Hisobot")
xat(mavzu="Majlis", kimga="Aliyev", muhim=True)
```

Nomli argumentlar o'rinlilardan keyin yoziladi. Standart qiymatli parametrlar ham oxirida turadi.

## Standart qiymat tuzog'i

Standart qiymat funksiya **ta'riflanganda bir marta** hisoblanadi, har chaqiruvda emas. Shuning uchun o'zgaruvchan standart qiymat chaqiruvlar orasida umumiy bo'lib qoladi:

```python run
def xato(element, royxat=[]):
    royxat.append(element)
    return royxat

print(xato(1), xato(2))

def togri(element, royxat=None):
    if royxat is None:
        royxat = []
    royxat.append(element)
    return royxat

print(togri(1), togri(2))
```

## return

`return` natijani chaqiruvchiga qaytaradi va funksiyani shu zahoti tugatadi. `return` bo'lmasa, natija `None`. Hisoblovchi funksiya `print` qilmasin, **qaytarsin**: shunda natijani boshqa hisobda ishlatish va sinash mumkin.

```python run
def statistika(sonlar):
    if not sonlar:
        return None
    return min(sonlar), max(sonlar), sum(sonlar) / len(sonlar)

kichik, katta, ortacha = statistika([4, 9, 1, 7])     # tuple yoyildi
print(kichik, katta, ortacha)
print(statistika([]))
```

## Argumentlar qanday uzatiladi

Funksiyaga nusxa emas, **obyektning o'zi** uzatiladi. Parametr — shu obyektning yangi nomi. Obyektni o'zgartirsangiz, tashqarida ham ko'rinadi. Parametrga yangi qiymat bersangiz, tashqariga ta'sir qilmaydi:

```python run
def ozgartir(a):
    a.append(99)       # obyektning o'zi o'zgaradi
    a = [0]            # nom boshqa obyektga bog'landi

r = [1, 2]
ozgartir(r)
print(r)
```

Kutilmagan ta'sirning oldini olish uchun funksiya odatda argumentini o'zgartirmaydi va yangi obyekt qaytaradi.

## Ko'rinish sohasi

Nom shu tartibda qidiriladi (**LEGB**): Local — funksiya ichi, Enclosing — o'rab turgan funksiya, Global — modul, Built-in — ichki nomlar.

```python run error
STAVKA = 0.12

def soliq(summa):
    natija = summa * STAVKA      # global nomni o'qish mumkin
    return natija

print(soliq(1000))
print(natija)                    # mahalliy nom tashqarida ko'rinmaydi
```

Funksiya ichida nomga qiymat berilsa, u butun funksiya uchun **mahalliy** hisoblanadi. Global nomni o'zgartirish uchun `global` kerak, lekin undan qoching: qiymatni parametr sifatida bering va natijani qaytaring.

```python run error
hisob = 0

def oshir():
    hisob += 1       # mahalliy deb hisoblandi, qiymati hali yo'q

oshir()
```

## Hujjat va tur izohlari

Birinchi satrdagi matn — **docstring**, uni `help()` va muharrirlar ko'rsatadi. Tur izohlari kutilgan turlarni bildiradi, lekin bajarilish paytida tekshirilmaydi:

```python run
def oylik_tolov(summa: float, oylar: int, yillik_foiz: float = 24.0) -> float:
    """Annuitet kredit bo'yicha oylik to'lovni qaytaradi.

    summa: kredit miqdori
    oylar: muddat, oyda
    yillik_foiz: yillik stavka, foizda
    """
    f = yillik_foiz / 100 / 12
    return summa * f / (1 - (1 + f) ** -oylar)

print(f"{oylik_tolov(50_000_000, 36):,.0f}")
help(oylik_tolov)
```

## Funksiya — obyekt

Uni nomga bog'lash, ro'yxatga solish, argument qilib berish va natija sifatida qaytarish mumkin. Lambda, dekorator va qayta chaqiruvlar shunga asoslangan:

```python run
def qosh(a, b): return a + b
def kopaytir(a, b): return a * b

amallar = {"+": qosh, "*": kopaytir}
print(amallar["*"](6, 7))

def qolla(f, *args):
    return f(*args)

print(qolla(max, 3, 8, 5))
```

## Rekursiya

Funksiya o'zini chaqirishi mumkin. Buning uchun **to'xtash sharti** va har qadamda kichrayadigan masala kerak. Ichma-ich tuzilmalar uchun bu tabiiy yechim:

```python run
def yoy(a):
    natija = []
    for x in a:
        if isinstance(x, list):
            natija.extend(yoy(x))
        else:
            natija.append(x)
    return natija

print(yoy([1, [2, [3, 4]], [5]]))
```

Python chaqiruvlar chuqurligini cheklaydi (odatda 1000), shuning uchun uzun chiziqli takror uchun sikl yozing.

## Yaxshi funksiya belgilari

- **Bitta** ishni bajaradi va nomi shu ishni aytadi: `hisobla_soliq`, `yubor_xat`.
- Bir xil argumentga bir xil natija beradi va yashirin holatga tayanmaydi.
- Ko'p parametr yig'ilib qolsa, ularni klass yoki `dataclass` ga birlashtirish vaqti kelgan.
--- task
Matn statistikasi uchun uchta funksiya yozing:

- `sozlar(matn)` — matndagi so'zlar ro'yxati: kichik harflarda, chetidagi `.,!?:;` belgilarisiz;
- `chastota(matn, eng_kam=1)` — `{so'z: soni}` lug'ati, faqat `eng_kam` martadan kam uchramagan so'zlar bilan;
- `eng_kop(matn)` — eng ko'p uchragan so'z va uning sonini **tuple** qilib qaytaradi. Matn bo'sh bo'lsa, `None`.

`chastota` ichida `sozlar` dan, `eng_kop` ichida `chastota` dan foydalaning.
--- starter
def sozlar(matn):
    return []

def chastota(matn, eng_kam=1):
    return {}

def eng_kop(matn):
    return None

namuna = "Kod yozish oson. Kod o'qish qiyin, yaxshi kod esa o'qilishi oson!"
print(sozlar(namuna))
print(chastota(namuna, eng_kam=2))
print(eng_kop(namuna))
--- checks
assert sozlar("Bir, IKKI! uch?") == ["bir", "ikki", "uch"], f"sozlar('Bir, IKKI! uch?') natijasi: {sozlar('Bir, IKKI! uch?')}"
assert sozlar("a - b") in (["a", "-", "b"], ["a", "b"]) and sozlar("") == [], "Bo'sh matnda bo'sh ro'yxat qaytishi kerak."
assert chastota("a b a") == {"a": 2, "b": 1}, f"chastota('a b a') natijasi: {chastota('a b a')}"
assert chastota("a b a", eng_kam=2) == {"a": 2}, "eng_kam=2 bo'lsa, faqat 2 va undan ko'p uchraganlar qolsin."
assert chastota("a b a") == {"a": 2, "b": 1}, "Ikkinchi chaqiruvda natija o'zgardi: lug'atni funksiya ichida yarating."
assert eng_kop("x y. Y") == ("y", 2), f"eng_kop('x y. Y') natijasi: {eng_kop('x y. Y')}"
assert eng_kop("") is None, "Bo'sh matn uchun None qaytaring."
--- solution
def sozlar(matn):
    return [s.strip(".,!?:;") for s in matn.lower().split()]

def chastota(matn, eng_kam=1):
    hisob = {}
    for s in sozlar(matn):
        hisob[s] = hisob.get(s, 0) + 1
    return {s: n for s, n in hisob.items() if n >= eng_kam}

def eng_kop(matn):
    hisob = chastota(matn)
    if not hisob:
        return None
    soz = max(hisob, key=hisob.get)
    return soz, hisob[soz]

namuna = "Kod yozish oson. Kod o'qish qiyin, yaxshi kod esa o'qilishi oson!"
print(sozlar(namuna))
print(chastota(namuna, eng_kam=2))
print(eng_kop(namuna))
--- hints
- Har bir so'z uchun: s.strip(".,!?:;")
- Sanash: hisob[s] = hisob.get(s, 0) + 1
- Eng ko'pi: max(hisob, key=hisob.get)
--- expected
['kod', 'yozish', 'oson', 'kod', "o'qish", 'qiyin', 'yaxshi', 'kod', 'esa', "o'qilishi", 'oson']
{'kod': 3, 'oson': 2}
('kod', 3)
--- task
`quvur(*funksiyalar)` — funksiyalarni ketma-ket ulaydigan yangi funksiya qaytarsin: `quvur(f, g)(x)` = `g(f(x))`. Birinchi funksiya **istalgan** argumentlarni (o'rinli va nomli) qabul qilsin, keyingilari bitta qiymat oladi. Funksiya berilmasa, qiymat o'zgarmay qaytsin.

`qayta(f, n)` — `f` ni `n` marta ketma-ket qo'llaydigan funksiya: `qayta(f, 3)(x)` = `f(f(f(x)))`.
--- starter
def quvur(*funksiyalar):
    return funksiyalar[0]

def qayta(f, n):
    return f

tozala = quvur(str.strip, str.lower, str.split)
print(tozala("  Salom Python "))
print(qayta(lambda x: x * 2, 3)(1))
--- checks
assert quvur(str.strip, str.lower, str.split)("  A B ") == ["a", "b"], "Funksiyalar chapdan o'ngga ulansin."
assert quvur(lambda a, b, *, c=0: a + b + c, str)(1, 2, c=3) == "6", "Birinchi funksiyaga hamma argument uzatilsin."
assert quvur()(5) == 5, "Funksiyasiz quvur qiymatni o'zgarishsiz qaytarsin."
_q = quvur(len); assert _q("abc") == 3 and _q("a") == 1, "Quvur qayta-qayta ishlatilsin."
assert qayta(lambda x: x * 2, 3)(1) == 8 and qayta(lambda x: x * 2, 0)(7) == 7, "qayta(f, 3)(1) = 8, qayta(f, 0)(7) = 7."
--- solution
def quvur(*funksiyalar):
    def ishla(*args, **kwargs):
        if not funksiyalar:
            return args[0]
        natija = funksiyalar[0](*args, **kwargs)
        for f in funksiyalar[1:]:
            natija = f(natija)
        return natija
    return ishla

def qayta(f, n):
    def ishla(x):
        for _ in range(n):
            x = f(x)
        return x
    return ishla

tozala = quvur(str.strip, str.lower, str.split)
print(tozala("  Salom Python "))
print(qayta(lambda x: x * 2, 3)(1))
--- hints
- Ichki funksiya yozib, o'shani qaytaring.
- Birinchisini *args, **kwargs bilan, qolganini siklda chaqiring.
--- expected
['salom', 'python']
8
