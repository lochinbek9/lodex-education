Dastur ma'lumotni klaviatura, fayl yoki boshqa dasturdan oladi va natijani ekranga yoki faylga beradi. Bu darsda standart kiritish-chiqarish oqimlari va fayllar bilan ishlaymiz.

## input()

`input()` standart kirishdan (stdin) bitta satr o'qiydi va **doim matn** qaytaradi. Son kerak bo'lsa, aylantiriladi. Bu sahifada javoblar oldindan tayyorlangan, ular oyna ostida ko'rinib turadi:

```python run stdin=Laylo|28|3.75
ism = input("Ism: ")
yosh = int(input("Yosh: "))
ball = float(input("O'rtacha ball: "))
print(f"{ism}: {yosh + 1} yoshga to'ladi, ball {ball:.1f}")
```

## Bir satrda bir nechta qiymat

`split()` satrni bo'laklarga ajratadi, `map()` har birini songa aylantiradi:

```python run stdin=12,7|3,8,15,4
a, b = map(int, input("Ikki son: ").split(","))
sonlar = [int(x) for x in input("Sonlar: ").split(",")]
print(a * b, sum(sonlar), max(sonlar))
```

## Kiritilganni tekshirish

Foydalanuvchi istalgan narsani yozishi mumkin. To'g'ri qiymat kelguncha qayta so'rash — odatiy naqsh:

```python run stdin=yigirma|-5|34
def son_sora(xabar, kichik, katta):
    while True:
        matn = input(xabar)
        try:
            qiymat = int(matn)
        except ValueError:
            print(f"  {matn!r} butun son emas")
            continue
        if kichik <= qiymat <= katta:
            return qiymat
        print(f"  {kichik} dan {katta} gacha bo'lsin")

print("Qabul qilindi:", son_sora("Yosh: ", 0, 120))
```

> Kiritilgan matnni `eval()` ga bermang: foydalanuvchi shu yo'l bilan istalgan kodni ishga tushiradi. Oddiy qiymatlar uchun xavfsiz `ast.literal_eval()` bor.

## Chiqarish

```python run
a, b, c = 5, 0.63, "salom"
print(a, b, c, sep=" | ")
print("a: %d, b: %0.4f, c: %s" % (a, b, c))
print(f"a: {a}, b: {b:.4f}, c: {c}")
```

Dasturning ikkita chiqish oqimi bor: **stdout** — natija, **stderr** — xato va xabarlar. Ajratilsa, natijani faylga yo'naltirganda xabarlar unga aralashmaydi:

```python run
import sys
print("natija")
print("ogohlantirish", file=sys.stderr)
```

## Faylga yozish va o'qish

`with` blok tugaganda faylni **o'zi yopadi**, xato chiqsa ham. Usiz ma'lumot xotira buferida qolib, faylga yozilmasligi mumkin:

```python run
with open("jurnal.txt", "w", encoding="utf-8") as f:
    f.write("2026-09-01 boshlandi\n")
    f.writelines(["2026-09-02 davom etdi\n", "2026-09-03 tugadi\n"])

with open("jurnal.txt", encoding="utf-8") as f:
    for raqam, satr in enumerate(f, start=1):
        print(raqam, satr.rstrip("\n"))
```

| Rejim | Ma'nosi |
| --- | --- |
| `"r"` | o'qish (standart), fayl bo'lmasa xato |
| `"w"` | yozish, eski mazmun **o'chib ketadi** |
| `"a"` | oxiriga qo'shish |
| `"x"` | yangi fayl yaratish, bor bo'lsa xato |
| `"rb"` `"wb"` | baytlar: rasm, arxiv |
| `"r+"` | o'qish va yozish |

| O'qish usuli | Qachon |
| --- | --- |
| `for satr in f` | katta fayl: xotirada faqat bitta satr turadi |
| `f.read()` | kichik fayl, hammasi bitta matn |
| `f.readlines()` | satrlar ro'yxati kerak bo'lsa |

`encoding="utf-8"` ni doim yozing: aks holda kodirovka operatsion tizimga bog'liq bo'ladi va boshqa kompyuterda matn buziladi.

## Fayl ko'rsatkichi

Fayl o'qilgan sari ko'rsatkich suriladi. Oxiriga yetgach, `read()` bo'sh matn qaytaradi:

```python run
with open("a.txt", "w+", encoding="utf-8") as f:
    f.write("salom")
    print(repr(f.read()))      # ko'rsatkich oxirida
    f.seek(0)
    print(repr(f.read()))
```

## pathlib

Yo'llarni matn qilib ulash o'rniga `Path` ishlating: u Windows va Linux farqini o'zi hal qiladi:

```python run
from pathlib import Path

papka = Path("hisobotlar")
papka.mkdir(exist_ok=True)
fayl = papka / "sentabr.txt"
fayl.write_text("jami: 1200\n", encoding="utf-8")

print(fayl.name, fayl.stem, fayl.suffix, fayl.exists())
print(fayl.read_text(encoding="utf-8").strip())
print([p.name for p in papka.glob("*.txt")])
```

## Fayl xatolari

Fayl bor-yo'qligini oldindan tekshirgandan ko'ra, ochib ko'rib, xatoni ushlagan ishonchliroq: tekshiruv va ochish orasida fayl o'chirilishi mumkin.

```python run
try:
    with open("yoq.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError as xato:
    print("Fayl topilmadi:", xato.filename)
```
--- task
Birinchi satrda ism, ikkinchi satrda bo'sh joy bilan ajratilgan ballar keladi. Ism va o'rtacha ballni verguldan keyin 1 xona bilan shu ko'rinishda chiqaring:

`Jasur: o'rtacha 85.3`
--- stdin
Jasur
90 78 88
--- starter
ism = input()
satr = input()

# Kodni shu yerga yozing
print(ism, satr)
--- checks
_l = _out.strip().splitlines()[-1]
assert _l == "Jasur: o'rtacha 85.3", f"Oxirgi satr «Jasur: o'rtacha 85.3» bo'lishi kerak, hozir: «{_l}»"
assert "input(" in _src and "85" not in _src, "Javobni qo'lda yozmang, ballardan hisoblang."
--- solution
ism = input()
satr = input()

ballar = [int(x) for x in satr.split()]
ortacha = sum(ballar) / len(ballar)
print(f"{ism}: o'rtacha {ortacha:.1f}")
--- hints
- satr.split() matnni bo'laklarga ajratadi, har birini int() ga aylantiring.
- O'rtacha = sum(ballar) / len(ballar), ko'rinishi: {ortacha:.1f}
--- expected
Jasur
90 78 88
Jasur: o'rtacha 85.3
--- task
Kirish shakli: birinchi satrda buyruqlar soni `n`, keyin `n` ta buyruq:

- `kirim SUMMA`, `chiqim SUMMA` — qoldiqni o'zgartiradi (boshida 0);
- mablag' yetmasa, `Yetarli emas` chiqadi va qoldiq o'zgarmaydi;
- summa butun musbat son bo'lmasa yoki buyruq noma'lum bo'lsa, `Xato: ` va asl satr chiqadi.

Oxirida `Qoldiq: 700` ko'rinishida natija. Dastur hech qanday kirishda to'xtab qolmasin.
--- stdin
5
kirim 1000
chiqim 300
chiqim 5000
kirim abc
sarf 10
--- starter
n = int(input())
qoldiq = 0
for _ in range(n):
    satr = input()

print("Qoldiq:", qoldiq)
--- checks
def _y(*satrlar):
    _it, _b = iter([str(len(satrlar)), *satrlar]), []
    exec(_src, {"__name__": "__main__", "input": lambda *a: next(_it), "print": lambda *a, **k: _b.append(" ".join(map(str, a)))})
    return _b
_r = _y("kirim 1000", "chiqim 300", "chiqim 5000", "kirim abc", "sarf 10")
assert _r == ["Yetarli emas", "Xato: kirim abc", "Xato: sarf 10", "Qoldiq: 700"], f"Kutilgan: Yetarli emas / Xato: kirim abc / Xato: sarf 10 / Qoldiq: 700. Hozir: {_r}"
assert _y("kirim 5", "chiqim 5") == ["Qoldiq: 0"], "Butun qoldiqni chiqarish mumkin bo'lsin."
assert _y("kirim -5", "kirim", "", "kirim 1 2") == ["Xato: kirim -5", "Xato: kirim", "Xato: ", "Xato: kirim 1 2", "Qoldiq: 0"], f"Manfiy, bo'sh va ortiqcha qismli buyruqlar xato bo'lsin. Hozir: {_y('kirim -5', 'kirim', '', 'kirim 1 2')}"
--- solution
n = int(input())
qoldiq = 0
for _ in range(n):
    satr = input()
    match satr.split():
        case ["kirim" | "chiqim" as buyruq, summa] if summa.isdecimal() and int(summa) > 0:
            summa = int(summa)
            if buyruq == "kirim":
                qoldiq += summa
            elif summa <= qoldiq:
                qoldiq -= summa
            else:
                print("Yetarli emas")
        case _:
            print(f"Xato: {satr}")

print("Qoldiq:", qoldiq)
--- hints
- satr.split() natijasida aynan ikki qism borligini tekshiring.
- "abc".isdecimal() yolg'on, "-5".isdecimal() ham.
--- expected
5
kirim 1000
chiqim 300
chiqim 5000
Yetarli emas
kirim abc
Xato: kirim abc
sarf 10
Xato: sarf 10
Qoldiq: 700
