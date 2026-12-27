Siz so'zdan so'zga o'tib matn tuzadigan kichik **til modeli** yozasiz. Katta chatbotlar ham keyingi bo'lakni bashorat qiladi. Farqi shundaki, siznikiga bir necha gap yetadi va u faqat oxirgi so'zni eslaydi.

## Kerak bo'ladi

- [Lug'atlar](/python/lugatlar), [ro'yxatlar](/python/royxatlar), [sikllar](/python/sikllar), [matn ustida amallar](/python/matn-amallari).

## 1-qadam. Kimdan keyin kim keladi?

Matnni so'zlarga bo'lib, har bir so'zdan keyin kelgan so'zlarni ro'yxatga yig'amiz. Nuqta ham alohida so'z: shunda model gap qayerda tugashini o'rganadi.

```python
matn = "mushuk sut ichdi . mushuk uxladi . it sut ichdi ."
sozlar = matn.split()

keyin = {}
for bu, keyingi in zip(sozlar, sozlar[1:]):
    keyin.setdefault(bu, []).append(keyingi)

for soz, royxat in keyin.items():
    print(soz, "->", royxat)
```

```text
mushuk -> ['sut', 'uxladi']
sut -> ['ichdi', 'ichdi']
ichdi -> ['.', '.']
. -> ['mushuk', 'it']
uxladi -> ['.']
it -> ['sut']
```

«sut» dan keyin «ichdi» ikki marta yozilgan. Takrorlar kerak: tasodifiy tanlashda ko'p uchragan so'z ko'proq chiqadi.

## 2-qadam. Matn tuzing

```python
import random

matn = """
bugun havo issiq . bugun biz bog'ga bordik . biz bog'da olma terdik .
ukam olma yedi . ukam bog'da uxlab qoldi . keyin biz uyga qaytdik .
kechqurun havo salqin bo'ldi . buvim choy damladi . biz choy ichdik .
buvim ertak aytdi . ukam ertak tinglab uxlab qoldi .
"""
sozlar = matn.split()

keyin = {}
for bu, keyingi in zip(sozlar, sozlar[1:]):
    keyin.setdefault(bu, []).append(keyingi)

def gap(boshi, uzunlik=12):
    natija = [boshi]
    while natija[-1] != "." and len(natija) < uzunlik:
        natija.append(random.choice(keyin[natija[-1]]))
    return " ".join(natija)

random.seed(4)
for boshi in ("bugun", "ukam", "buvim", "biz"):
    print(gap(boshi))
```

```text
bugun havo salqin bo'ldi .
ukam bog'da olma terdik .
buvim choy ichdik .
biz bog'ga bordik .
```

## Sinaymiz

Har bir boshlanish so'zi uchun 5 tadan, jami 20 ta gap oling va belgilang:

| Tur | Soni |
| --- | --- |
| Matnda aynan bor gap | |
| Yangi va ma'noli gap | |
| Yangi, lekin ma'nosiz gap | |

So'ng matnga o'zingiz yozgan 10 ta gap qo'shib, jadvalni takrorlang.

## O'ylab ko'ring

1. Matnda «bugun havo issiq» deyilgan, model esa «bugun havo salqin bo'ldi» deb yozdi. Gap ravon, lekin rostmi? Model buni bila oladimi?
2. `gap("maktab")` deb yozsangiz, nima bo'ladi? Nega?
3. Matn faqat bir kishining hikoyalaridan iborat bo'lsa, tuzilgan gaplar kimning uslubiga o'xshaydi? Uni o'zingizniki deb topshirish to'g'rimi?

## Davom ettiring

- **Ikki so'z xotira.** Lug'at kaliti sifatida oxirgi ikki so'zni oling: `(oldingi, bu)`. Gaplar ravonroq bo'ladi, lekin yangi gaplar kamayadi. Nega?
- Noma'lum so'z uchun xato chiqarmang: ro'yxatdan tasodifiy boshlanish tanlang.
- O'zbek xalq maqollaridan 30 tasini kiritib, «yangi maqollar» tuzing va sinfga qaysi biri haqiqiy ekanini toptiring.

## O'qituvchiga

- **1-savolga.** Model faqat so'zlarning yonma-yon kelishini biladi, voqeani emas. Katta chatbotlarning ishonch bilan yozgan xatosi (gallyutsinatsiya) ham shu bilan bog'liq: ravonlik va haqiqat bir narsa emas.
- **2-savolga.** `KeyError`: bu so'z matnda yo'q.
- **Ikki so'z xotira.** Uzunroq kalit kam uchraydi, ko'pincha bitta davomi bo'ladi. Shuning uchun model manbani ko'chira boshlaydi. Ko'proq matn kerak bo'ladi.
- **Qoqiladigan joy.** Nuqta oldida bo'sh joy bo'lmasa, «ichdi.» alohida so'z bo'lib qoladi va gap tugamaydi. Tayyor matnni `matn.replace(".", " .")` bilan tozalash mumkin.
- **Manba.** O'quvchi o'zi yozgan yoki erkin foydalansa bo'ladigan matnni kiritsin.
