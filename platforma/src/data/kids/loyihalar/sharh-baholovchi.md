[«Kayfiyat o'lchagich»](/bolalar/loyihalar/kayfiyat-olchagich) loyihasidagi qog'oz jadvalni dasturga aylantirasiz. Dastur so'zlarning bahosini misollardan o'zi hisoblaydi, yangi sharhni baholaydi va aniqligini chiqaradi.

## Kerak bo'ladi

- Python asoslari: [ro'yxatlar](/python/royxatlar), [sikllar](/python/sikllar), [lug'atlar](/python/lugatlar), [funksiyalar](/python/funksiyalar).
- Hamma kodni saytda (lodex-education.vercel.app/bolalar/loyihalar) kirishsiz ishga tushirish va o'zgartirish mumkin.

## 1-qadam. So'zlarni sanang

Har bir misol — juftlik: matn va belgi (1 — ijobiy, −1 — salbiy). So'z uchragan har safar uning bahosiga belgi qo'shiladi.

```python
misollar = [
    ("film juda qiziq", 1),
    ("musiqa juda chiroyli", 1),
    ("film juda zerikarli", -1),
]

baho = {}
for matn, belgi in misollar:
    for soz in matn.split():
        baho[soz] = baho.get(soz, 0) + belgi

print(baho)
```

```text
{'film': 0, 'juda': 1, 'qiziq': 1, 'musiqa': 1, 'chiroyli': 1, 'zerikarli': -1}
```

`baho.get(soz, 0)` — so'z lug'atda bo'lmasa, 0 dan boshlaydi. «juda» ikki marta +1, bir marta −1 oldi, shuning uchun bahosi 1.

## 2-qadam. Model va sinov

To'liq dasturda o'quv misollari va sinov misollari **alohida** ro'yxatda turadi.

```python
def organ(misollar):
    baho = {}
    for matn, belgi in misollar:
        for soz in matn.split():
            baho[soz] = baho.get(soz, 0) + belgi
    return baho

def bahola(baho, matn):
    yigindi = sum(baho.get(soz, 0) for soz in matn.split())
    if yigindi > 0:
        return 1
    if yigindi < 0:
        return -1
    return 0

oquv = [
    ("film juda qiziq", 1), ("aktyorlar zo'r o'ynagan", 1),
    ("musiqa juda chiroyli", 1), ("qiziq va kulgili film", 1),
    ("oxiri zo'r", 1),
    ("film juda zerikarli", -1), ("musiqa baland va yomon", -1),
    ("oxiri zerikarli", -1), ("aktyorlar yomon o'ynagan", -1),
    ("uzun va zerikarli film", -1),
]
sinov = [
    ("musiqa zo'r", 1), ("juda kulgili film", 1),
    ("aktyorlar yomon", -1), ("film yomon emas", 1),
    ("juda uzun", -1), ("voy zo'r uxlab qoldim", -1),
]

nom = {1: "ijobiy", -1: "salbiy", 0: "bilmadim"}
baho = organ(oquv)
togri = 0
for matn, javob in sinov:
    model = bahola(baho, matn)
    togri += model == javob
    print(f"{matn}: {nom[model]} (aslida {nom[javob]})")
print(f"To'g'ri: {togri} / {len(sinov)}")
```

```text
musiqa zo'r: ijobiy (aslida ijobiy)
juda kulgili film: ijobiy (aslida ijobiy)
aktyorlar yomon: salbiy (aslida salbiy)
film yomon emas: salbiy (aslida ijobiy)
juda uzun: bilmadim (aslida salbiy)
voy zo'r uxlab qoldim: ijobiy (aslida salbiy)
To'g'ri: 3 / 6
```

`model == javob` rost bo'lsa 1, yolg'on bo'lsa 0 deb qo'shiladi.

## Sinaymiz

1. `oquv` ro'yxatini `sinov` o'rniga berib ko'ring. Aniqlik necha bo'ldi? Nega bu songa maqtanib bo'lmaydi?
2. O'nta yangi o'quv misoli qo'shing, sinovga tegmang. Natijani jadvalga yozing.

| Nima o'zgardi | O'quv misollari soni | Sinovda to'g'ri |
| --- | --- | --- |
| Boshlang'ich holat | 10 | 3 / 6 |
| | | |
| | | |

## O'ylab ko'ring

1. «Film» va «film» dastur uchun bir xil so'zmi? `split()` dan oldin nima qilish kerak?
2. Sinovdagi xatoni ko'rib, aynan shu gaplarni o'quv ro'yxatiga qo'shsangiz, aniqlik oshadi. Bu nega aldov?

## Davom ettiring

- «emas» so'zi uchrasa, undan oldingi so'zning bahosini teskari qiling.
- Eng ijobiy va eng salbiy uchta so'zni chiqaring: `sorted(baho, key=baho.get)`.
- Modelni kitob yoki o'yin sharhlariga o'rgating. Kamida 30 ta misol yig'ing va 10 tasini sinovga ajrating.

## O'qituvchiga

- **1-sinov.** O'quv misollarida natija 10 / 10: model ularni ko'rgan. Sinovda esa 3 / 6.
- **1-savolga.** Yo'q, bular har xil kalit. `matn.lower().split()` yozish kerak.
- **2-savolga.** Sinov endi yangi misol emas. Sinov ro'yxati o'zgarmay turishi kerak, tuzatishdan keyin esa yangi sinov yig'iladi.
- **«emas» uchun yechim g'oyasi.** `sozlar = matn.split()` qilib, `enumerate` bilan yuriladi. Keyingi so'z «emas» bo'lsa, baho `-1` ga ko'paytiriladi. Shunda «film yomon emas» +2 oladi.
- **Mezon.** O'quvchi istalgan so'zning bahosi qayerdan kelganini qo'lda tushuntirib bera olsin.
