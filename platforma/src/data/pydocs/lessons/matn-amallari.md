Matn (`str`) — Unicode belgilarining **o'zgarmas** ketma-ketligi. Ro'yxatdagi kabi indeks va kesim ishlaydi, lekin belgini joyida almashtirib bo'lmaydi. Har bir metod **yangi** matn qaytaradi.

```python run error
s = "Toshkent"
print(len(s), s[0], s[-1])
print(s[0:4], s[::2], s[::-1])
s[0] = "t"
```

## Matnni yozish usullari

| Yozuv | Ma'nosi |
| --- | --- |
| `\n` `\t` | yangi satr, tabulyatsiya |
| `\\` `\"` `\'` | belgining o'zi |
| `\u2713` | Unicode kodi bo'yicha belgi |
| `r"C:\yangi"` | xom matn: `\` maxsus ma'no olmaydi |
| `"""..."""` | bir necha satrli matn |

```python run
print("1-qator\n\t2-qator")
print(r"C:\yangi\tizim")
print("yonma-yon turgan " "matnlar " "o'zi ulanadi")
```

## Qidirish

`index()` topmasa `ValueError` beradi, `find()` esa `-1` qaytaradi. Faqat bor-yo'qligi kerak bo'lsa, `in` yetarli:

```python run
s = "Hello world!"
print(s.index("o"), s.find("z"), s.rfind("o"))
print(s.count("l"))
print("world" in s)
print(s.startswith("Hello"), s.endswith((".", "!")))   # bir nechta variant
```

> `if s.find("Hello"):` — xato kod. Matn boshida topilsa, natija `0`, ya'ni "yolg'on" bo'ladi. `in` ishlating.

## Kesim

`s[boshi:oxiri:qadam]` — oxirgi indeks kirmaydi:

```python run
s = "Hello world!"
print(s[3:7])
print(s[3:7:2])
print(s[:5], s[-6:], s[::-1])
```

## Registr va tozalash

```python run
s = "  Python Dasturlash Tili \n"
print(repr(s.strip()), repr(s.rstrip()))
toza = s.strip()
print(toza.upper(), toza.lower(), toza.swapcase())
print("report_2026.csv".removesuffix(".csv").removeprefix("report_"))
print("Straße".casefold() == "STRASSE".casefold())     # registrsiz solishtirish
```

`strip("abc")` **qism matnni** emas, chetdagi shu harflarning istalganini olib tashlaydi. Aniq boshlanma yoki tugallanma uchun `removeprefix()` va `removesuffix()` ishlatiladi:

```python run
print("data.csv".rstrip(".csv"))
print("access.csv".rstrip(".csv"))          # kutilmagan natija
print("access.csv".removesuffix(".csv"))
```

## Bo'lish va birlashtirish

```python run
qator = "Karimov;Toshkent;;4200"
print(qator.split(";"))                 # bo'sh maydon saqlanadi
print("  bir   ikki ".split())          # argumentsiz: istalgan bo'sh joy
print("kalit=a=b".split("=", 1))        # faqat birinchi ajratgich
print("server:8080".partition(":"))
print("1-satr\n2-satr".splitlines())
print(" | ".join(["bir", "ikki", "uch"]))
```

`join()` faqat matnlarni birlashtiradi, sonlar oldin aylantiriladi: `", ".join(map(str, sonlar))`.

## Almashtirish

```python run
print("2026.09.01".replace(".", "-"))
print("a-b-c".replace("-", "", 1))

jadval = str.maketrans({"(": "", ")": "", "-": " "})
print("(90) 123-45-67".translate(jadval))    # ko'p belgini birdan
```

O'zgarish saqlanib qolishi uchun natijani nomga bog'lash kerak: `s = s.replace(...)`.

## Tekshirish metodlari

```python run
for x in ["2026", "20.5", "abc", "a1", ""]:
    print(f"{x!r:7} isdigit={x.isdigit()} isalpha={x.isalpha()} isalnum={x.isalnum()}")
```

`isdigit()` manfiy va kasr sonni tanimaydi. Matn songa aylanishini bilishning ishonchli yo'li — `float()` ni [xatoni ushlab](/python/xatolar) chaqirish.

## Matn va baytlar

Fayl va tarmoq baytlar bilan ishlaydi. `encode()` matnni baytga, `decode()` teskarisiga aylantiradi. UTF-8 da bitta belgi 1 dan 4 baytgacha joy oladi:

```python run
s = "Oʻzbek ✓"
b = s.encode("utf-8")
print(len(s), len(b))
print(b)
print(b.decode("utf-8") == s)
print(ord("A"), chr(1202))
```

Bir xil ko'ringan belgilar turli kodga ega bo'lishi mumkin. O'zbek lotin yozuvida bu amaliy muammo: `ʻ` (U+02BB), `’` va `'` — uch xil belgi. Qidirishdan oldin ularni bir xil ko'rinishga keltiring:

```python run
def normal(s):
    for belgi in "ʻʼ‘’`":
        s = s.replace(belgi, "'")
    return s.casefold()

print("Oʻzbek" == "O'zbek", normal("Oʻzbek") == normal("O'zbek"))
```
--- task
Tizimdan kelgan yozuv tartibsiz: `xom` matnda ortiqcha bo'sh joy va har xil registr bor. Quyidagilarni hisoblang:

- `maydonlar` — `;` bo'yicha bo'lingan, chetidagi bo'sh joylari olib tashlangan maydonlar **ro'yxati**;
- `fio` — birinchi maydon, har bir so'zi bosh harf bilan;
- `login` — email maydonining `@` gacha qismi, kichik harflarda;
- `telefon` — uchinchi maydondagi faqat **raqamlar**.
--- starter
xom = "  KARIMOVA  dilnoza ; D.Karimova@Example.com ; +998 (90) 123-45-67 "

maydonlar = []
fio = ""
login = ""
telefon = ""

print(maydonlar)
print(fio)
print(login)
print(telefon)
--- checks
assert maydonlar == ["KARIMOVA  dilnoza", "D.Karimova@Example.com", "+998 (90) 123-45-67"], f"maydonlar: {maydonlar}"
assert fio == "Karimova Dilnoza", f"fio «Karimova Dilnoza» bo'lishi kerak (so'zlar orasida bitta bo'sh joy), hozir «{fio}»."
assert login == "d.karimova", f"login «d.karimova» bo'lishi kerak, hozir «{login}»."
assert telefon == "998901234567", f"telefon faqat raqamlardan iborat bo'lsin, hozir «{telefon}»."
assert "998901234567" not in _src, "Javobni qo'lda yozmang, xom matndan hisoblang."
--- solution
xom = "  KARIMOVA  dilnoza ; D.Karimova@Example.com ; +998 (90) 123-45-67 "

maydonlar = [m.strip() for m in xom.split(";")]
fio = " ".join(maydonlar[0].title().split())
login = maydonlar[1].split("@")[0].lower()
telefon = "".join(b for b in maydonlar[2] if b.isdigit())

print(maydonlar)
print(fio)
print(login)
print(telefon)
--- hints
- Har bir maydonga strip() qo'llang: [m.strip() for m in xom.split(";")]
- Ortiqcha bo'sh joyni split() va " ".join() yo'qotadi.
- Raqamlar: "".join(b for b in matn if b.isdigit())
--- expected
['KARIMOVA  dilnoza', 'D.Karimova@Example.com', '+998 (90) 123-45-67']
Karimova Dilnoza
d.karimova
998901234567
--- task
`slug(sarlavha)` — sarlavhadan veb-manzil yasang: `"O'zbekiston: 2026-yil YAKUNLARI!"` → `"ozbekiston-2026-yil-yakunlari"`.

- kichik harflar; apostroflar (`'`, `ʻ`, `’`) **o'chiriladi**;
- lotin harfi va raqamdan boshqa har qanday ketma-ketlik **bitta** `-` ga aylanadi;
- boshida va oxirida `-` qolmaydi.

`re` modulisiz, matn metodlari bilan yeching.
--- starter
def slug(sarlavha):
    return sarlavha.lower().replace(" ", "-")

print(slug("O'zbekiston: 2026-yil YAKUNLARI!"))
--- checks
assert "import re" not in _src, "re modulisiz yeching."
for _k, _j in [("O'zbekiston: 2026-yil YAKUNLARI!", "ozbekiston-2026-yil-yakunlari"), ("  Python   3 ", "python-3"), ("Gʻalaba — bu ish’", "galaba-bu-ish"), ("!!!", ""), ("a_b/c", "a-b-c"), ("Привет world", "world")]:
    assert slug(_k) == _j, f"slug({_k!r}) = {_j!r} bo'lishi kerak, hozir {slug(_k)!r}."
--- solution
def slug(sarlavha):
    s = sarlavha.lower()
    for apostrof in "'ʻ’":
        s = s.replace(apostrof, "")
    s = "".join(b if b.isascii() and b.isalnum() else " " for b in s)
    return "-".join(s.split())

print(slug("O'zbekiston: 2026-yil YAKUNLARI!"))
--- hints
- Keraksiz belgilarni bo'sh joyga almashtiring, keyin split() ortiqchasini yutib yuboradi.
- isalnum() kirill harflariga ham rost: isascii() ni ham tekshiring.
--- expected
ozbekiston-2026-yil-yakunlari
