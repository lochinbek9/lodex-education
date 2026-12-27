[«Raqamni taniydigan qog'oz»](/bolalar/loyihalar/raqam-taniydigan-qogoz) loyihasidagi qorovullarni kodga almashtirasiz. Dastur buzilgan rasmni taniydi, so'ng minglab tasodifiy rasmda o'zini imtihon qiladi.

## Kerak bo'ladi

- [Ro'yxatlar](/python/royxatlar), [sikllar](/python/sikllar), [funksiyalar](/python/funksiyalar), [list comprehension](/python/list-comprehension).

## 1-qadam. Rasmni matnga aylantiring

3 × 5 katakli raqam 15 belgidan iborat satr bo'ladi: `#` — bo'yalgan, `.` — bo'sh. Farqni sanash uchun ikkita satrni yonma-yon yuritamiz.

```python
def farq(a, b):
    return sum(x != y for x, y in zip(a, b))

uch = "###..####..####"
toqqiz = "####.####..####"
yetti = "###..#.#..#..#."

for boshi in range(0, 15, 3):
    print(uch[boshi:boshi + 3], toqqiz[boshi:boshi + 3], yetti[boshi:boshi + 3])
print("3 va 9:", farq(uch, toqqiz))
print("3 va 7:", farq(uch, yetti))
```

```text
### ### ###
..# #.# ..#
### ### .#.
..# ..# .#.
### ### .#.
3 va 9: 1
3 va 7: 6
```

## 2-qadam. Eng yaqin namunani toping

```python
NAMUNA = {
    0: "####.##.##.####", 1: ".#.##..#..#.###",
    2: "###..#####..###", 3: "###..####..####",
    4: "#.##.####..#..#", 5: "####..###..####",
    6: "####..####.####", 7: "###..#.#..#..#.",
    8: "####.#####.####", 9: "####.####..####",
}

def farq(a, b):
    return sum(x != y for x, y in zip(a, b))

def tani(rasm):
    farqlar = {raqam: farq(rasm, namuna) for raqam, namuna in NAMUNA.items()}
    eng_kam = min(farqlar.values())
    nomzodlar = [raqam for raqam, f in farqlar.items() if f == eng_kam]
    return nomzodlar, eng_kam

rasmlar = {
    "A": "#.##.###...#..#",
    "D": "####.##.##.####",
    "E": "###..#..#..#..#",
}
for nom, rasm in rasmlar.items():
    nomzodlar, f = tani(rasm)
    print(nom, "->", nomzodlar, "farq:", f)
```

```text
A -> [4] farq: 1
D -> [0] farq: 0
E -> [3, 4] farq: 4
```

E rasmda ikki nomzod teng chiqdi. Bunday holda dastur «bilmadim» deyishi kerak.

## 3-qadam. Katta imtihon

Tasodifiy raqamni olib, bir nechta katagini teskari qilamiz va dastur taniy oladimi, tekshiramiz. Har bir qiyinlik darajasida 2000 ta rasm.

```python
import random

NAMUNA = {
    0: "####.##.##.####", 1: ".#.##..#..#.###",
    2: "###..#####..###", 3: "###..####..####",
    4: "#.##.####..#..#", 5: "####..###..####",
    6: "####..####.####", 7: "###..#.#..#..#.",
    8: "####.#####.####", 9: "####.####..####",
}

def farq(a, b):
    return sum(x != y for x, y in zip(a, b))

def tani(rasm):
    farqlar = {raqam: farq(rasm, namuna) for raqam, namuna in NAMUNA.items()}
    eng_kam = min(farqlar.values())
    nomzodlar = [raqam for raqam, f in farqlar.items() if f == eng_kam]
    return nomzodlar[0] if len(nomzodlar) == 1 else None

def buz(rasm, soni):
    kataklar = list(rasm)
    for i in random.sample(range(15), soni):
        kataklar[i] = "." if kataklar[i] == "#" else "#"
    return "".join(kataklar)

random.seed(1)
for soni in range(5):
    togri = bilmadim = 0
    for _ in range(2000):
        raqam = random.randrange(10)
        javob = tani(buz(NAMUNA[raqam], soni))
        togri += javob == raqam
        bilmadim += javob is None
    print(f"{soni} ta buzuq katak: to'g'ri {togri / 20:.0f}%, bilmadim {bilmadim / 20:.0f}%")
```

```text
0 ta buzuq katak: to'g'ri 100%, bilmadim 0%
1 ta buzuq katak: to'g'ri 82%, bilmadim 10%
2 ta buzuq katak: to'g'ri 68%, bilmadim 17%
3 ta buzuq katak: to'g'ri 53%, bilmadim 24%
4 ta buzuq katak: to'g'ri 37%, bilmadim 31%
```

`random.seed(1)` tasodifni takrorlanadigan qiladi: dasturni qayta ishga tushirsangiz, natija o'zgarmaydi.

## Sinaymiz

`random.seed` ichidagi sonni uch marta o'zgartiring. Foizlar qanchaga farq qildi? 2000 o'rniga 20 ta rasm bo'lsa-chi (`range(2000)` ni `range(20)` ga, `/ 20` ni `* 5` ga almashtiring)?

## O'ylab ko'ring

1. Bitta katak buzilganda ham xato bor. Qaysi raqamlar bir-biriga juda yaqin?
2. Raqamlarning shaklini o'zgartirib, xatoni kamaytirsa bo'ladimi? Pochta indeksidagi raqamlar nega maxsus shaklda yozilishini o'ylab ko'ring.

## Davom ettiring

- Bir raqamga bir nechta namuna bering: `7: ["...", "..."]`. E rasm endi taniladimi?
- Qaysi raqam qaysi biri bilan adashtirilganini sanang. Natija lug'ati kaliti: `(asl, javob)`.
- Raqamlarni 5 × 7 katakka o'tkazing va imtihonni takrorlang.

## O'qituvchiga

- **1-savolga.** Bitta katak farq qiladigan juftlar: 0 va 8, 3 va 9, 5 va 6, 5 va 9, 6 va 8, 8 va 9. Shulardan birida aynan o'sha katak buzilsa, rasm qo'shni raqamning o'ziga aylanadi.
- **2-savolga.** Ha: namunalar bir-biridan qancha uzoq bo'lsa, model shuncha chidamli. Indeks raqamlarini mashina o'qishi uchun ham shaklni bir xil qilish so'raladi.
- **Sinov.** 2000 ta rasmda foizlar 1–2 birlikka, 20 tada esa ancha ko'p o'zgaradi. Kichik sinov ishonchli emas.
- **Qoqiladigan joy.** Satr uzunligi 15 bo'lmasa, `zip` ortiqcha belgini indamay tashlab ketadi. Yangi namunadan keyin `len()` bilan tekshirtiring.
