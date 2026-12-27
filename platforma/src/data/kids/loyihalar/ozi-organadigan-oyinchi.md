[«O'ynab o'rganadigan quti»](/bolalar/loyihalar/organadigan-quti)ni dasturga aylantirasiz. Kompyuter avval tavakkal o'ynaydi, keyin yuzlab o'yindan yutish sirini o'zi topadi. Sirni kodga yozmaysiz.

**O'yin:** 7 ta cho'p, navbat bilan 1 yoki 2 ta olinadi, oxirgisini olgan yutadi.

## Kerak bo'ladi

- [Lug'atlar](/python/lugatlar), [funksiyalar](/python/funksiyalar), [shartlar](/python/shartlar), [sikllar](/python/sikllar).

## 1-qadam. Stakanlar va qog'ozlar

Har bir holat (nechta cho'p qolgani) uchun yurishlar va ularning «qog'ozlari» soni saqlanadi. `random.choices` qog'ozi ko'p yurishni ko'proq tanlaydi.

```python
import random

random.seed(3)
quti = {n: {1: 2, 2: 2} for n in range(2, 8)}
quti[1] = {1: 2}

def tanla(qoldi):
    stakan = quti[qoldi]
    return random.choices(list(stakan), list(stakan.values()))[0]

print([tanla(7) for _ in range(12)])
quti[7][1] = 20
print([tanla(7) for _ in range(12)])
```

```text
[1, 2, 1, 2, 2, 1, 1, 2, 1, 1, 2, 1]
[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
```

Ikkinchi qatorda «1» ancha ko'paydi: unga 20 ta qog'oz qo'yildi.

## 2-qadam. O'ynab o'rganish

```python
import random

def yangi_quti():
    quti = {n: {1: 2, 2: 2} for n in range(2, 8)}
    quti[1] = {1: 2}
    return quti

def tanla(stakan):
    return random.choices(list(stakan), list(stakan.values()))[0]

def raqib(qoldi):
    # Yarim hollarda to'g'ri yuradi, yarmida tavakkal
    if qoldi % 3 and random.random() < 0.5:
        return qoldi % 3
    return random.choice([1, 2]) if qoldi > 1 else 1

def oyna(quti):
    qoldi, yurishlar = 7, []
    while True:
        yurish = tanla(quti[qoldi])
        yurishlar.append((qoldi, yurish))
        qoldi -= yurish
        if qoldi == 0:
            return True, yurishlar
        qoldi -= raqib(qoldi)
        if qoldi == 0:
            return False, yurishlar

def organ(quti, yutdi, yurishlar):
    if yutdi:
        for holat, yurish in yurishlar:
            quti[holat][yurish] += 1
        return
    for holat, yurish in reversed(yurishlar):
        if sum(quti[holat].values()) > 1:
            quti[holat][yurish] -= 1
            return

random.seed(1)
quti = yangi_quti()
for bosqich in range(5):
    yutuq = 0
    for _ in range(100):
        yutdi, yurishlar = oyna(quti)
        organ(quti, yutdi, yurishlar)
        yutuq += yutdi
    print(f"{bosqich * 100 + 1}-{bosqich * 100 + 100}-o'yinlar: {yutuq}% yutuq")

for holat in (7, 5, 4, 2):
    eng = max(quti[holat], key=quti[holat].get)
    print(f"{holat} ta cho'p qolsa, {eng} ta oladi", quti[holat])
```

```text
1-100-o'yinlar: 69% yutuq
101-200-o'yinlar: 87% yutuq
201-300-o'yinlar: 94% yutuq
301-400-o'yinlar: 97% yutuq
401-500-o'yinlar: 95% yutuq
7 ta cho'p qolsa, 1 ta oladi {1: 414, 2: 10}
5 ta cho'p qolsa, 2 ta oladi {1: 4, 2: 186}
4 ta cho'p qolsa, 1 ta oladi {1: 231, 2: 3}
2 ta cho'p qolsa, 2 ta oladi {1: 0, 2: 229}
```

Oxirgi to'rt qator — dastur topgan qoida. Uni hech kim aytmagan: raqibning kodida bor, lekin quti u kodni ko'rmaydi, faqat yutdi yoki yutqazdi.

## Sinaymiz

`raqib` ichidagi `0.5` ni o'zgartirib, birinchi 100 va oxirgi 100 o'yin natijasini yozing.

| Raqib | Birinchi 100 | Oxirgi 100 |
| --- | --- | --- |
| Faqat tavakkal (0) | | |
| O'rtacha (0.5) | | |
| Xatosiz (1) | | |

## O'ylab ko'ring

1. `random.seed` ni o'zgartirsangiz, quti har safar bir xil tez o'rganadimi?
2. Quti yutuqda ikkala yurishini ham mukofotlaydi, ulardan biri yomon bo'lsa ham. Bu nega baribir ishlaydi?
3. Mukofot faqat «tez yutish» uchun berilsa, dastur nimani o'rganadi? Hayotdan shunga o'xshash misol toping.

## Davom ettiring

- Cho'plar sonini 10 ta qiling. Koddagi qaysi uchta joy o'zgaradi?
- Uchta yurishga ruxsat bering: 1, 2 yoki 3. Quti topgan yangi sir qanday?
- Ikkita qutini bir-biriga qarshi o'ynating.

## O'qituvchiga

- **Sir.** Raqibga 3 ga bo'linadigan son qoldirish: 7 da 1, 5 da 2, 4 da 1, 2 da 2. Uchta yurishli o'yinda bu son 4 ga aylanadi.
- **2-savolga.** Yomon yurish ba'zan yutuqqa olib keladi, lekin yaxshi yurish tez-tez olib keladi. Ko'p o'yinda yaxshisining qog'ozi tezroq ko'payadi.
- **10 ta cho'p uchun.** `range(2, 8)` → `range(2, 11)`, `qoldi, yurishlar = 7, []` dagi 7 → 10 va oxirgi chiqarishdagi holatlar ro'yxati.
- **Qoqiladigan joy.** Yutuq 100% ga yetmasligi mumkin: quti yurishni baribir tasodifiy tanlaydi. O'rgatib bo'lgach, `tanla` o'rniga `max` ishlatilsa, u doim eng yaxshi yurishni oladi.
- **3-savolga.** Model biz xohlagan narsani emas, o'lchangan narsani oshiradi. Masalan, faqat baho uchun o'qigan o'quvchi javobni yodlaydi.
