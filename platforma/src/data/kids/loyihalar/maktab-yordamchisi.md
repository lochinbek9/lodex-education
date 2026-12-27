Siz maktab haqidagi savollarga javob beradigan yordamchi yasaysiz. Uning eng muhim xususiyati — javobni bilmasa, **«bilmayman» deyishi**. U matn o'ylab topmaydi, faqat siz yozgan va tekshirgan javoblardan tanlaydi.

## Kerak bo'ladi

- [Matn ustida amallar](/python/matn-amallari), [to'plamlar](/python/toplamlar), [ro'yxatlar](/python/royxatlar), [funksiyalar](/python/funksiyalar).

## 1-qadam. Savolni kalit so'zlarga ajrating

O'zbek tilida so'z oxiri ko'p o'zgaradi: kutubxona, kutubxonada, kutubxonaning. Oddiy usul: so'zning faqat boshidagi 5 harfini olamiz, 3 harfli va undan qisqa so'zlarni tashlaymiz.

```python
def kalitlar(matn):
    toza = matn.lower().replace("?", "").replace(",", "")
    return {soz[:5] for soz in toza.split() if len(soz) > 3}

print(sorted(kalitlar("Kutubxona qachon ochiladi?")))
print(sorted(kalitlar("Kutubxonaning ochilish vaqti qachon?")))
```

```text
['kutub', 'ochil', 'qacho']
['kutub', 'ochil', 'qacho', 'vaqti']
```

Ikki savol turlicha yozilgan, lekin uchta kaliti umumiy.

## 2-qadam. Yordamchi va chegara

Har bir bilim — savol namunasi va javob. Yordamchi umumiy kaliti eng ko'p bilimni topadi. Umumiy kalit `CHEGARA` dan kam bo'lsa, javob bermaydi.

```python
BILIM = [
    ("Kutubxona qachon ochiladi, ish vaqti", "Kutubxona 9:00 dan 17:00 gacha ochiq."),
    ("Robototexnika to'garagi qachon, qaysi kuni", "To'garak seshanba va payshanba, 15:00 da."),
    ("Oshxona qachon ochiladi, tushlik vaqti", "Tushlik 12:00 dan 13:30 gacha."),
    ("Yo'qolgan narsani qayerdan topaman", "Topilgan narsalar navbatchi xonasida turadi."),
]
CHEGARA = 2

def kalitlar(matn):
    toza = matn.lower().replace("?", "").replace(",", "")
    return {soz[:5] for soz in toza.split() if len(soz) > 3}

def javob_ber(savol):
    eng_ball, eng_javob = 0, ""
    for namuna, javob in BILIM:
        ball = len(kalitlar(savol) & kalitlar(namuna))
        if ball > eng_ball:
            eng_ball, eng_javob = ball, javob
    if eng_ball < CHEGARA:
        return "Bilmayman. Navbatchi o'qituvchidan so'rang."
    return eng_javob

savollar = [
    "Kutubxonaning ochilish vaqti qachon?",
    "To'garak qachon bo'ladi?",
    "Telefonim yo'qoldi, qayerdan topaman?",
    "Direktor qachon keladi?",
    "Bugun tushlikda nima bor?",
]
for savol in savollar:
    print(savol)
    print("   ", javob_ber(savol))
```

```text
Kutubxonaning ochilish vaqti qachon?
    Kutubxona 9:00 dan 17:00 gacha ochiq.
To'garak qachon bo'ladi?
    To'garak seshanba va payshanba, 15:00 da.
Telefonim yo'qoldi, qayerdan topaman?
    Topilgan narsalar navbatchi xonasida turadi.
Direktor qachon keladi?
    Bilmayman. Navbatchi o'qituvchidan so'rang.
Bugun tushlikda nima bor?
    Bilmayman. Navbatchi o'qituvchidan so'rang.
```

## Sinaymiz

`CHEGARA` ni 1, 2 va 3 qilib, beshta savolni tekshiring.

| Chegara | To'g'ri javob | Noto'g'ri javob | Ortiqcha «bilmayman» |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

Oxirgi ikki savolning javobi bilimlar ro'yxatida yo'q: ular uchun «bilmayman» — **to'g'ri javob**.

## O'ylab ko'ring

1. Chegara 1 bo'lganda direktor haqidagi savolga nima deb javob berdi? Nega?
2. Maktab uchun qaysi xato yomonroq: noto'g'ri vaqt aytishmi yoki ortiqcha «bilmayman»mi?
3. Kutubxona vaqti o'zgarsa, yordamchi buni qayerdan biladi? Kim javobgar?

## Davom ettiring

- Maktabingiz uchun 15 ta haqiqiy bilim yig'ing. Har javobni maktab xodimi tasdiqlasin va sanasi yozilsin.
- 5 nafar o'quvchidan 4 tadan savolni **o'z so'zi bilan** yozib berishni so'rang. Shu 20 ta savol — sinov to'plami.
- «Bilmayman» deyilgan savollarni ro'yxatga yozib boring: ular keyingi bilimlar uchun tayyor reja.

## O'qituvchiga

**Sinov javoblari** (sahifadagi kod bilan tekshirilgan):

| Chegara | To'g'ri | Noto'g'ri | Ortiqcha «bilmayman» |
| --- | --- | --- | --- |
| 1 | 3 | 2 | 0 |
| 2 | 5 | 0 | 0 |
| 3 | 4 | 0 | 1 |

- **1-savolga.** «qachon» so'zi umumiy bo'lgani uchun birinchi mos kelgan javob — kutubxona vaqti chiqadi. Bitta umumiy so'z dalil emas.
- **2-savolga.** Yagona to'g'ri javob yo'q, dalil talab qiling. Odatda noto'g'ri ma'lumot yomonroq, chunki odam uni tekshirmaydi.
- **Asosiy fikr.** Bu chatbot emas, qidiruv: javoblarni odam yozadi. Shuning uchun u o'ylab topmaydi, lekin yozilmagan narsani ham bilmaydi.
- **Qoqiladigan joy.** 5 harf qoidasi ham adashadi: «qo'shiq» va «qo'shimcha» so'zlarining dastlabki 5 belgisi bir xil. O'quvchilardan yana shunday juftlik topishni so'rang.
