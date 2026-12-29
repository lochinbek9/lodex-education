Bu qo'llanma Python kursini guruhda o'tadigan mentor va o'qituvchi uchun. U darsni takrorlamaydi. Bu yerda mashg'ulot rejasi, jonli ko'rsatish uchun kodlar, o'quvchilar qoqiladigan joylar, muhokama savollari va baholash mezonlari bor.

Kursda 59 mavzu bor, guruhda hammasini ketma-ket o'tish shart emas. Bu qo'llanma ulardan 8 bosqichli yo'l tuzadi: til asoslari, kerakli murakkab mavzular va yakuniy loyiha. Har bosqich oxirida qaysi mavzular o'qilishi ko'rsatilgan. Reja 24 mashg'ulotga, har biri 90 daqiqaga mo'ljallangan: haftasiga ikki marta o'tilsa, 12 hafta. Qolgan bo'limlar (algoritmlar, SQL, FastAPI, NumPy) mustaqil o'qish yoki davomiy guruh uchun.

| Bosqich | Mashg'ulot | Nima topshiriladi |
| --- | --- | --- |
| 1. Birinchi qadamlar | 2 | Vaqtni formatlaydigan dastur |
| 2. Shart va takrorlash | 3 | Kiritishni tekshiradigan dastur |
| 3. Ma'lumot tuzilmalari | 4 | Matn tahlili |
| 4. Funksiyalar | 3 | Kichik funksiyalar to'plami |
| 5. Xatolar, fayllar, modullar | 3 | Faylni o'qib, hisobot chiqaradigan dastur |
| 6. Obyektga yo'naltirilgan dasturlash | 3 | Uch klassli model |
| 7. Murakkab mavzular | 3 | Dekorator va generator |
| 8. Yakuniy loyihalar | 3 | Bitta loyiha va himoya |

## Mashg'ulotni qanday tuzish kerak

| Bosqich | Vaqt | Nima qilinadi |
| --- | --- | --- |
| Takror | 10 daq | Oldingi mavzudan ikki savol, javob kod yozmasdan aytiladi |
| Jonli kod | 20 daq | Siz yozasiz, guruh har ishga tushirishdan oldin natijani aytadi |
| Platformadagi dars | 35 daq | Har kim o'zi yechadi, siz aylanib yurasiz |
| Xatolar tahlili | 15 daq | Guruhda uchragan ikki xato birga o'qiladi |
| Yakun | 10 daq | Bitta savolga yozma javob: «Bugun nima kutganimdan boshqacha ishladi?» |

**Bashorat, keyin ishga tushirish.** Kodni ishga tushirishdan oldin guruhdan natijani so'rang va javoblarni doskaga yozing. Noto'g'ri bashorat eng foydali daqiqa: odam o'zining qaysi tasavvuri xato ekanini ko'radi. Tayyor natijani ko'rsatib tushuntirish esa «hammasi tushunarli» degan yolg'on hisni beradi.

**Yordam berish tartibi.** O'quvchi qotib qolsa, klaviaturani olmang. Tartib bilan so'rang:

1. Xato xabarining oxirgi satrini o'qing. Unda nima deyilgan?
2. Shu satrda o'zgaruvchida nima bor deb o'ylaysiz? `print` bilan tekshiring.
3. Eng kichik kirish uchun qo'lda hisoblang: nima chiqishi kerak edi?
4. Platformadagi maslahatni oching.

Dars oynasida yechim uch marta urinilgandan yoki hamma maslahat ochilgandan keyin ko'rinadi. Yechimni ko'rgan o'quvchi uni yopib, xotiradan qayta yozsin va har satr nima uchun kerakligini aytsin.

**AI yordamchilar haqida.** Guruh bilan boshidanoq qoida kelishing. Ishlaydigan qoida: birinchi to'rt bosqichda AI kod yozmaydi, faqat xato xabarini tushuntiradi. Keyingi bosqichlarda foydalanish mumkin, lekin himoyada har satr so'raladi. Tushuntirib bera olmagan kod topshirilmagan hisoblanadi.

**Oldindan bilish kerak bo'lgan texnik narsalar**

- Kurs hisobsiz va to'liq ochiq, mavzularni istalgan tartibda o'tasiz. Har mashg'ulotdan oldin shu mavzudagi mashqlarni o'zingiz yechib qo'ying.
- Natijalar o'quvchining o'z brauzerida saqlanadi, sizga avtomatik ko'rinmaydi. Topshiriqni ekrandan yoki yuborilgan koddan qabul qiling. Umumiy kompyuterda har o'quvchiga brauzerda alohida profil oching, aks holda natijalar aralashadi.
- Birinchi ishga tushirishda Python internetdan yuklanadi. Mashg'ulotdan oldin har kompyuterda bitta dasturni ishga tushirib qo'ying.
- [Sertifikat](/python) uchun olti bo'lim testi, uch loyiha va yakuniy imtihon kerak. Bu rejadagi mavzular «Asoslar»ni to'liq, «Yuqori daraja»ni qisman qoplaydi, qolganini o'quvchi mustaqil o'qiydi. Buni guruhga boshidan ayting.

**Bilimi har xil guruh.** Birinchi mashg'ulotda uch savol bering: sikl yozgansizmi, funksiya yozgansizmi, xatoni o'zingiz topganmisiz? Tajribalilarga dars topshirig'i o'rniga bosqich oxiridagi qo'shimcha topshiriqni bering. Ular boshlovchiga yordam bersin, lekin uning klaviaturasiga tegmasin.

## 1. Birinchi qadamlar

**Bosqich oxirida o'quvchi:** qiymat turini ayta oladi, kiritilgan matnni songa aylantiradi, natijani kerakli ko'rinishda chiqaradi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | `print()`, o'zgaruvchilar va turlar, `input()` | `=` belgisi tenglik emas, qiymat berish |
| 2 | Hisoblash va f-satrlar, takror | `/`, `//` va `%` farqi, kasr sonlar aniqligi |

**Jonli ko'rsating.** Har satrdan oldin natijani so'rang:

```python
yosh = "20"
print(yosh * 2)
print(int(yosh) * 2)
print(7 / 2, 7 // 2, 7 % 2)
print(-7 // 2)
print(0.1 + 0.2 == 0.3)
```

```text
2020
40
3.5 3 1
-4
False
```

`-7 // 2` ko'pchilikni hayron qoldiradi: `//` nolga qarab emas, pastga qarab yaxlitlaydi. Oxirgi satr Python xatosi emas. Kompyuter kasrni ikkilik sanoqda saqlaydi, 0,1 esa unda cheksiz kasr. Shuning uchun pul tiyinda, butun son bilan hisoblanadi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| `7 + 5` o'rniga `75` chiqdi | `input()` doim matn qaytaradi | «`type(a)` nima deydi?» |
| `tezlik = tezlik + 25` mantiqsiz tuyuladi | `=` matematikadagi tenglik deb o'qilyapti | «Avval qaysi tomoni hisoblanadi?» |
| `Print("Salom")` ishlamadi | Katta-kichik harf farqi | «Xabardagi nomni harfma-harf o'qing» |
| `{tezlik}` shundayligicha chiqdi | Qo'shtirnoq oldidagi `f` yo'q | «Python bu qavs qiymat ekanini qayerdan biladi?» |

**Muhokama**

- Telefon raqamini son qilib saqlash to'g'rimi? *(Yo'q. U bilan hisob qilinmaydi, boshidagi nol va `+` yo'qoladi.)*
- `x = 5`, `y = x`, `x = 7` bo'lsa, `y` nechchi? *(5. `y` nomga emas, qiymatga bog'langan.)*

**Qo'shimcha topshiriq.** Soniyalarni `soat:daqiqa:soniya` ko'rinishiga o'tkazing, har qism ikki xonali bo'lsin. Yechim namunasi:

```python
jami = 8130
soat, qoldiq = jami // 3600, jami % 3600
print(f"{soat:02d}:{qoldiq // 60:02d}:{qoldiq % 60:02d}")
```

```text
02:15:30
```

**Keyingi bosqichga o'tish sharti:** o'quvchi ikki son so'rab, ularning o'rtachasini ikki xona aniqlikda chiqaradigan dasturni yordamsiz, 10 daqiqada yozadi.

**Kurs mavzulari:** [O'zgaruvchilar](/python/ozgaruvchilar), [Operatorlar](/python/operatorlar), [Matnni formatlash](/python/matn-formatlash).

## 2. Shart va takrorlash

**Bosqich oxirida o'quvchi:** shartlar tartibini asoslaydi, sikl qachon to'xtashini ko'rsatadi, `for` va `while` ni o'rniga qarab tanlaydi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Shartlar | Shartlar tartibi natijani o'zgartiradi |
| 2 | `while`, `for` va `range` | Har siklda «nima o'zgaradi va qachon tugaydi?» |
| 3 | Ichma-ich sikllar, takror | Jadval bo'yicha qo'lda yurib chiqish |

**Jonli ko'rsating.** Bu kod xatosiz ishlaydi, lekin javobi noto'g'ri. Guruh sababini topsin:

```python
ball = 90
if ball >= 56:
    baho = 3
elif ball >= 71:
    baho = 4
elif ball >= 86:
    baho = 5
else:
    baho = 2
print(baho)
```

```text
3
```

Python birinchi rost shartda to'xtaydi. Demak, eng qattiq shart birinchi turishi kerak. Shu misol muhim fikrni beradi: xato xabari chiqmagani dastur to'g'ri degani emas.

**Siklni qo'lda yurish.** Yangi siklni ishga tushirishdan oldin guruh jadval to'ldirsin: har aylanishda har bir o'zgaruvchi nechchi. Uch aylanish yetadi. Bu usul zerikarli tuyuladi, lekin «sikl sehr» degan tasavvurni eng tez yo'qotadi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Dastur to'xtamaydi | `while` ichida shartdagi qiymat o'zgarmaydi | «Qaysi satr siklni tugatadi?» |
| Oxirgi son kirmay qoldi | `range(1, 100)` 99 da tugaydi | «`list(range(1, 4))` nima chiqaradi?» |
| Yig'indi faqat oxirgi songa teng | `jami = 0` sikl ichida turibdi | «Bu satr necha marta bajariladi?» |
| `break` tashqi siklni to'xtatmadi | U faqat o'zi turgan siklni to'xtatadi | «Bu `break` qaysi siklga tegishli?» |
| `if x == 3 or 5` doim rost | `5` ning o'zi rost qiymat | «`or` ning o'ng tomonini alohida o'qing» |

Cheksiz sikl sahifani qotirmaydi: platforma dasturni 10 soniyada to'xtatadi. Birinchi marta buni ataylab ko'rsating, shunda o'quvchilar sinashdan qo'rqmaydi.

**Muhokama**

- `for` ni `while` ga almashtirsa bo'ladimi, teskarisi-chi? *(`for` ni doim almashtirsa bo'ladi. `while` esa necha marta aylanish oldindan noma'lum bo'lganda kerak.)*
- `while True` yomon odatmi? *(Yo'q, agar ichida erishsa bo'ladigan `break` bo'lsa. Kiritishni tekshirishda u eng tushunarli yozuv.)*

**Qo'shimcha topshiriq.** Omonat yiliga 20% o'sadi. Necha yilda ikki barobar bo'ladi? Formula ishlatmasdan, sikl bilan toping.

```python
pul, yil = 1_000_000, 0
while pul < 2_000_000:
    pul *= 1.2
    yil += 1
print(yil, round(pul))
```

```text
4 2073600
```

**Keyingi bosqichga o'tish sharti:** o'quvchi begona siklni o'qib, ishga tushirmasdan natijasini aytadi va cheksiz siklning sababini topadi.

**Kurs mavzulari:** [Shartlar](/python/shartlar), [Sikllar](/python/sikllar).

## 3. Ma'lumot tuzilmalari

**Bosqich oxirida o'quvchi:** masalaga qarab ro'yxat, lug'at, tuple yoki to'plamni tanlaydi, nusxa bilan havola farqini tushuntiradi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Ro'yxat | Metod o'zini o'zgartiradimi yoki yangisini qaytaradimi |
| 2 | Kesim va nusxa | Ikki nom, bitta ro'yxat |
| 3 | Lug'at, tuple va set | Sanash usuli `get(k, 0) + 1` |
| 4 | Comprehension, takror | Avval oddiy sikl, keyin qisqa yozuv |

**Jonli ko'rsating.** Kursdagi eng muhim namoyishlardan biri. Doskada ikki nomdan bitta ro'yxatga ikki strelka chizing:

```python
a = [1, 2]
b = a
c = a.copy()
b.append(3)
print(a, c)

maydon = [[0] * 3] * 2
maydon[0][0] = 7
print(maydon)

maydon = [[0] * 3 for _ in range(2)]
maydon[0][0] = 7
print(maydon)
```

```text
[1, 2, 3] [1, 2]
[[7, 0, 0], [7, 0, 0]]
[[7, 0, 0], [0, 0, 0]]
```

Ikkinchi misolda tashqi ro'yxatda bitta ichki ro'yxat ikki marta turibdi. O'yin maydoni yoki jadval yozganda deyarli har bir o'quvchi shu xatoga tushadi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| `a = a.sort()` dan keyin `None` | `sort` ro'yxatning o'zini o'zgartiradi | «Bu metod nima qaytaradi?» |
| Ro'yxatdan o'chirganda ayrim elementlar qolib ketdi | Aylanayotgan ro'yxat o'zgartirilyapti | «O'chirilgandan keyin raqamlar qanday surildi?» |
| `KeyError` | Kalit yo'q | «Kalit yo'q bo'lsa, nima bo'lishi kerak: xato yoki 0?» |
| Uzun, o'qib bo'lmaydigan comprehension | Qisqa kod yaxshi kod deb o'ylanadi | «Buni bir nafasda ovoz chiqarib o'qing» |

**Tanlash mashqi.** Vaziyatni ayting, guruh tuzilmani tanlab, sababini aytsin: talabalar davomati *(ism → kunlar soni: lug'at)*, bir marta kelgan raqamlar *(to'plam)*, nuqta koordinatasi *(tuple)*, navbat *(ro'yxat yoki `deque`)*. Bir nechta to'g'ri javob bo'lishi mumkin, baho asosga qo'yiladi.

**Muhokama**

- Lug'at kaliti nega ro'yxat bo'la olmaydi? *(Kalit o'zgarmas bo'lishi kerak: o'zgarsa, uni topib bo'lmaydi.)*
- To'plamda qidirish nega ro'yxatdagidan tez? *(Ro'yxat boshidan qarab chiqiladi, to'plamda esa joyi xesh bilan darrov topiladi.)*

**Qo'shimcha topshiriq.** Matndagi so'zlarni sanab, eng ko'p uchragan ikkitasini chiqaring. Teng bo'lsa, alifbo tartibida.

```python
matn = "robot yurdi robot burildi sensor yurdi robot"
sanoq = {}
for soz in matn.split():
    sanoq[soz] = sanoq.get(soz, 0) + 1
tartib = sorted(sanoq.items(), key=lambda j: (-j[1], j[0]))
print(tartib[:2])
```

```text
[('robot', 3), ('yurdi', 2)]
```

`key` hali o'tilmagan bo'lsa, faqat eng ko'p uchragan bitta so'zni so'rang va 4-bosqichdan keyin topshiriqqa qayting.

**Keyingi bosqichga o'tish sharti:** o'quvchi `b = a` va `b = a.copy()` farqini chizib ko'rsatadi va lug'at bilan sanashni yoddan yozadi.

**Kurs mavzulari:** [Ro'yxatlar](/python/royxatlar), [Lug'atlar](/python/lugatlar), [To'plamlar](/python/toplamlar), [Ro'yxat ifodalari](/python/list-comprehension).

## 4. Funksiyalar

**Bosqich oxirida o'quvchi:** masalani kichik funksiyalarga bo'ladi, `return` va `print` ni aralashtirmaydi, ko'rinish sohasini tushuntiradi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | `def` va `return` | Funksiya qiymat qaytaradi, ekranga yozish boshqa ish |
| 2 | `*args`, `**kwargs`, standart qiymat, ko'rinish sohasi | O'zgaruvchan standart qiymat tuzog'i |
| 3 | `lambda` va saralash, takror | `key` funksiyasi har element uchun chaqiriladi |

**Jonli ko'rsating.** Avval faqat birinchi qismni ishga tushiring va `None` qayerdan kelganini so'rang:

```python
def kvadrat(x):
    print(x * x)

natija = kvadrat(4)
print(natija)


def qoshish(xabar, jurnal=[]):
    jurnal.append(xabar)
    return jurnal

print(qoshish("start"))
print(qoshish("stop"))
print(qoshish.__defaults__)
```

```text
16
None
['start']
['start', 'stop']
(['start', 'stop'],)
```

Oxirgi satr sababni ko'rsatadi: standart qiymat funksiya **yaratilganda** bir marta tuziladi va funksiyaning o'zida saqlanadi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Hisobda `None` va `TypeError` | `return` o'rniga `print` | «Chaqirilgan joyga nima qaytadi?» |
| `UnboundLocalError` | Funksiya ichida tashqi nomga qiymat berilyapti | «Bu nom funksiya uchun ichkimi yoki tashqimi?» |
| Funksiya e'lon qilindi, hech narsa bo'lmadi | Chaqirilmagan | «Qaysi satr uni ishga tushiradi?» |
| `sorted(a, key=f())` xato berdi | Funksiya berilish o'rniga chaqirilgan | «Qavs nimani anglatadi?» |

**Refaktoring mashqi.** Guruhga 2-bosqichdagi 25–30 satrli dasturni bering. Vazifa: natijani o'zgartirmasdan uch funksiyaga bo'lish. Yaxshi belgi: funksiya nomi `va` so'zisiz aytiladi. «Hisoblaydi va chiqaradi» desa, bo'linmagan.

**Muhokama**

- `global` nega yomon odat hisoblanadi? *(Funksiya natijasi argumentlariga emas, yashirin holatga bog'liq bo'lib qoladi. Uni alohida sinab bo'lmaydi.)*
- Bir satrli funksiyaga ehtiyoj bormi? *(Ha, agar nomi hisobning ma'nosini aytsa.)*

**Qo'shimcha topshiriq.** `eng_kop(royxat, soni=1)` funksiyasini yozing: eng ko'p uchragan elementlarni ro'yxat qilib qaytarsin. Bo'sh ro'yxat, `soni` juda katta bo'lgan holat va tenglik uchun nima qaytishini **kod yozishdan oldin** kelishib oling. Baho aynan shu kelishuvga qo'yiladi.

**Keyingi bosqichga o'tish sharti:** o'quvchi funksiyasiga kamida uchta `assert` yozadi, bittasi chekka holat uchun.

**Kurs mavzulari:** [Funksiyalar](/python/funksiyalar), [Ko'p argumentli funksiyalar](/python/argumentlar), [Lambda](/python/lambda).

## 5. Xatolar, fayllar va modullar

**Bosqich oxirida o'quvchi:** kutilgan xatoni aniq turi bilan ushlaydi, fayl va JSON bilan ishlaydi, vaqt oralig'ini to'g'ri hisoblaydi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | `try` va `except`, `raise` | Traceback pastdan yuqoriga o'qiladi |
| 2 | Fayllar | `"w"` eski mazmunni darhol o'chiradi |
| 3 | `json` va `datetime`, takror | Yarim tundan o'tgan vaqt |

**Jonli ko'rsating.** Yalang'och `except` haqiqiy xatoni qanday yashirishini ko'rsating. Kodda imlo xatosi bor, uni avval aytmang:

```python
def ortacha(sonlar):
    try:
        return sum(sonlar) / len(sonlarr)
    except:
        return 0

print(ortacha([10, 20, 30]))
```

```text
0
```

Endi `except:` ni `except ZeroDivisionError:` ga almashtiring. `NameError` ko'rinadi va xato bir daqiqada topiladi. Qoida: faqat nima qilishni bilgan xatoingizni ushlang.

**Traceback o'qish mashqi.** Uch qavatli chaqiruvda xato beradigan kod tayyorlang. O'quvchi uch savolga javob beradi: xato turi nima, qaysi satrda, u yerga qanday kelindi. Shu ko'nikma keyingi hamma bosqichlarda vaqtni tejaydi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Birinchi yomon qatorda butun ish to'xtadi | `try` siklni o'rab turibdi | «Xatodan keyin qaysi satrdan davom etadi?» |
| Fayl bo'shab qoldi | `"w"` rejimi | «Bu rejim faylni ochganda nima qiladi?» |
| `write()` sonda xato berdi | U faqat matn yozadi | «Faylda son bo'ladimi yoki belgilarmi?» |
| Vaqt farqi manfiy yoki kichik | `.days` yoki `.seconds` alohida olingan | «Butun farqni bitta songa qaysi metod aylantiradi?» |

**Muhokama**

- Funksiya xatoda `None` qaytargani yaxshimi yoki `raise` qilgani? *(Chaqiruvchi xatoni sezmasligi mumkin bo'lsa, `raise`. «Topilmadi» oddiy natija bo'lsa, `None` ham to'g'ri.)*
- Nega `with open(...)` ishlatamiz? *(Blokda xato chiqsa ham fayl yopiladi.)*

**Qo'shimcha topshiriq.** Satrlardan jami summani hisoblang, buzilgan satrlar raqamini alohida qaytaring.

```python
def hisobot(satrlar):
    jami, xato = 0, []
    for raqam, satr in enumerate(satrlar, start=1):
        try:
            nomi, narx = satr.split(";")
            jami += int(narx)
        except ValueError:
            xato.append(raqam)
    return jami, xato

print(hisobot(["non;4000", "sut", "tuz;ikki", "suv;3000"]))
```

```text
(7000, [2, 3])
```

Muhokama qiling: nega bitta `except ValueError` ikki xil buzilishni ham ushladi? *(Bo'laklar soni mos kelmasa ham, matn songa aylanmasa ham `ValueError` chiqadi.)*

**Keyingi bosqichga o'tish sharti:** o'quvchi begona tracebackdan xato turi, satri va sababini ikki daqiqada aytadi.

**Kurs mavzulari:** [Xatolarni ushlash](/python/xatolar), [Kiritish va chiqarish](/python/kiritish-chiqarish), [Sana va vaqt](/python/vaqt).

## 6. Obyektga yo'naltirilgan dasturlash

**Bosqich oxirida o'quvchi:** ma'lumot va u bilan ishlaydigan amallarni klassga yig'adi, merosni qachon ishlatmaslikni ham biladi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | `class`, `__init__`, `self` | `self` aynan qaysi obyekt ekani |
| 2 | `__str__`, `__repr__`, meros va `super()` | Meros «bir turi» degani, «ichida bor» degani emas |
| 3 | `property`, `classmethod`, `staticmethod`, «Asoslar» bo'limi testi | Setter ichida pastki chiziqli nom |

**Klassga ehtiyojdan boshlang.** Ta'rifdan boshlamang. Avval uchta motorni oddiy o'zgaruvchilar bilan yozdiring: `port1`, `quvvat1`, `port2`… To'rtinchi motor so'ralganda guruhning o'zi yaxshiroq usul izlaydi.

**Jonli ko'rsating.** Klass atributi va obyekt atributi farqi:

```python
class Jamoa:
    azolar = []

    def qosh(self, ism):
        self.azolar.append(ism)

a, b = Jamoa(), Jamoa()
a.qosh("Ali")
print(b.azolar)
print(a.azolar is b.azolar)
```

```text
['Ali']
True
```

Ro'yxat klassda bitta, hamma obyekt shuni ko'radi. Tuzatish: uni `__init__` ichida `self.azolar = []` qilib yaratish. Buni 3-bosqichdagi ikki strelka rasmiga bog'lang.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| `takes 0 positional arguments but 1 was given` | Metodda `self` yozilmagan | «`b.ishlat()` da Python birinchi argument qilib nimani beradi?» |
| `AttributeError` | `super().__init__()` chaqirilmagan | «Bu atributni qaysi satr yaratadi?» |
| `RecursionError` setterda | `self.gradus = ...` setterni qayta chaqiradi | «Bu satr qaysi metodni ishga tushiradi?» |
| `__str__` ichida `print` | Metod matn qaytarishi kerak | «`str(x)` ga nima qaytdi?» |

**Meros yoki tarkib.** Juftliklarni tarqating: Robot va Motor *(tarkib: robotda motor bor)*, Datchik va MasofaDatchigi *(meros)*, Buyurtma va Mijoz *(tarkib)*, Kvadrat va To'rtburchak *(bahsli: tomonlari alohida o'zgaradigan to'rtburchakda meros xatoga olib keladi)*.

**Muhokama**

- Har narsa klass bo'lishi kerakmi? *(Yo'q. Bitta metodi va `__init__` i bor klass ko'pincha oddiy funksiya bo'lishi kerak.)*
- Pastki chiziqli `_quvvat` haqiqatan yopiqmi? *(Yo'q, bu dasturchilar o'rtasidagi kelishuv.)*

**Qo'shimcha topshiriq.** Kutubxona modeli: `Kitob`, `Oquvchi`, `Kutubxona`. Bitta kitob ikki kishiga berilmaydi, o'quvchida uchtadan ortiq kitob bo'lmaydi, har ikki holatda o'z xato turi chiqadi. Kod yozishdan oldin klasslar va metodlar ro'yxati qog'ozda ko'rsatiladi.

**Keyingi bosqichga o'tish sharti:** o'quvchi `self` nima ekanini kod ustida ko'rsatadi va bitta masalada merosdan voz kechishni asoslaydi.

**Kurs mavzulari:** [Klasslar va obyektlar](/python/klasslar), [Obyekt modeli](/python/obyekt-modeli).

## 7. Murakkab mavzular

**Bosqich oxirida o'quvchi:** generator va dekorator qanday ishlashini chizib beradi, kodning tezligini o'lchamasdan ham taxmin qiladi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Generatorlar, kontekst menejerlari | Kod chaqirilganda emas, aylanganda bajariladi |
| 2 | Dekoratorlar | Uch qavatli funksiyani ichkaridan o'qish |
| 3 | Tur izohlari va `dataclass`, tezlik | Murakkablik sekundda emas, o'sishda o'lchanadi |

Bu bosqich oldingilardan ancha qiyin. Guruh sekinlashsa, dekoratorlarga alohida mashg'ulot qo'shing va tur izohlarini uyga bering.

**Jonli ko'rsating.** Bajarilish tartibini guruh bashorat qilsin:

```python
def sonlar():
    print("boshlandi")
    yield 1
    print("davom etdi")
    yield 2

g = sonlar()
print("yaratildi")
print(next(g))
print(list(g))
print(list(g))
```

```text
yaratildi
boshlandi
1
davom etdi
[2]
[]
```

Uch xulosa: chaqirish kodni bajarmaydi, `next` keyingi `yield` gacha yuradi, tugagan generator qayta boshlanmaydi.

**Dekoratorni uch qadamda tushuntiring**

1. Funksiya ham qiymat: `f = print; f("salom")`.
2. Funksiya qaytaradigan funksiya: [yopilma](/python/closure).
3. `@d` faqat qisqa yozuv: `f = d(f)`.

Birinchi ikkitasi mustahkam bo'lmaguncha `@` belgisini ko'rsatmang.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Bezatilgan funksiya `None` qaytaradi | O'ram `return f(...)` ni unutgan | «Asl natija qayerda yo'qoldi?» |
| Dekorator ta'rif paytida ishlab ketdi | O'ram qaytarish o'rniga funksiya chaqirilgan | «Qavs bormi?» |
| Ikkinchi siklda generator bo'sh | U bir martalik | «Uni kim oxirigacha aylantirdi?» |
| Memoizatsiya xato berdi | Argument ro'yxat, xeshlanmaydi | «Bu qiymat lug'at kaliti bo'la oladimi?» |

**Tezlikni his qildirish.** Amallarni sanang, soniyani emas. 10 000 elementda ichma-ich sikl eng yomon holatda 49 995 000 juftlikni tekshiradi, to'plam bilan esa 10 000 qadam yetadi:

```python
n = 10_000
print(n * (n - 1) // 2, n)
```

```text
49995000 10000
```

**Muhokama**

- Generator doim ro'yxatdan yaxshimi? *(Yo'q. Ikki marta aylanish, uzunlik yoki indeks kerak bo'lsa, ro'yxat.)*
- Tur izohi xato turdagi qiymatni to'xtatadimi? *(Yo'q, Python uni bajarish paytida tekshirmaydi. Buning uchun `mypy` kabi vosita kerak.)*

**Qo'shimcha topshiriq.** Funksiya necha marta chaqirilganini `f.soni` da saqlaydigan `@sanovchi` dekoratorini yozing. Funksiya nomi va qaytargan qiymati saqlansin.

```python
from functools import wraps

def sanovchi(f):
    @wraps(f)
    def ora(*args, **kwargs):
        ora.soni += 1
        return f(*args, **kwargs)
    ora.soni = 0
    return ora

@sanovchi
def kvadrat(x):
    return x * x

print(kvadrat(3), kvadrat(4), kvadrat.soni, kvadrat.__name__)
```

```text
9 16 2 kvadrat
```

**Keyingi bosqichga o'tish sharti:** o'quvchi oddiy dekoratorni namunasiz yozadi va ikki yechimdan qaysi biri katta ma'lumotda sekin bo'lishini asoslaydi.

**Kurs mavzulari:** [Generatorlar](/python/generatorlar), [Dekoratorlar](/python/dekoratorlar), [Murakkablik](/python/murakkablik). «Yuqori daraja» testi butun bo'lim bo'yicha, uni o'quvchi qolgan mavzularni o'qib bo'lgach topshiradi.

## 8. Yakuniy loyihalar

Kursda uch loyiha bor: [robot buyruqlari tili](/python/loyiha-robot-tili), [labirintda eng yaxshi yo'l](/python/loyiha-labirint) va [datchik ma'lumotlari tahlili](/python/loyiha-datchik). Har birida ikkita tekshiriladigan mashq bor, ikkinchisi qiyinroq. Uchala loyihani hamma yechadi. Himoyaga esa bittasini **kengaytirib** olib chiqadi: platformadagi yechim ochiq bo'lgani uchun uning o'zi himoya qilinmaydi.

| Loyiha | Kengaytirish g'oyalari |
| --- | --- |
| Robot tili | O'zgaruvchilar, `AGAR DEVOR` sharti, dasturni fayldan o'qish |
| Labirint | A* algoritmi, bir nechta maqsad, yo'lni ekranga chizish |
| Datchik tahlili | Datchik jim qolgan vaqtni topish, CSV hisobot, bir necha faylni birlashtirish |

| Mashg'ulot | Nima qilinadi |
| --- | --- |
| 1 | Loyihalarni yechish, kengaytirishni tanlash, bir sahifalik reja |
| 2 | Kod va testlar, juftlikda bir-birining kodini o'qish |
| 3 | Himoya: 5 daqiqa ko'rsatish, 5 daqiqa savol |

**Reja nimadan iborat:** kirish va chiqish namunasi, funksiyalar ro'yxati, uchta sinov holati. Rejasiz kod boshlanmaydi.

**Baholash, 30 ball**

| Mezon | Ball | To'liq ball uchun |
| --- | --- | --- |
| To'g'ri ishlashi | 8 | Rejadagi hamma holat va kamida ikki chekka holat |
| Tuzilishi | 6 | Har funksiya bitta ish qiladi, takror kod yo'q |
| Testlar | 6 | Kamida beshta tekshiruv, bittasi avval topilgan xato uchun |
| O'qilishi | 4 | Nomlar ma'noli, izoh «nima» emas, «nega» ni aytadi |
| Himoya | 6 | So'ralgan satrni tushuntiradi, kichik o'zgarishni jonli bajaradi |

**Himoyada so'raladigan savollar**

- Kirish bo'sh bo'lsa, nima bo'ladi? Hozir ko'rsating.
- Eng ko'p vaqt olgan xato qaysi edi, uni qanday topdingiz?
- Ma'lumot ming barobar oshsa, qaysi satr birinchi bo'lib sekinlashadi?
- Shu funksiyaga yangi buyruq qo'shib bering. *(Besh daqiqalik jonli o'zgarish mustaqillikni eng aniq ko'rsatadi.)*

**Keyingi yo'nalish.** Bitiruvchiga uch yo'l ko'rsating: shu kursdagi «Ishga tayyorlik» bo'limi (Git, testlash, SQL, FastAPI), «AI: noldan amaliyotgacha» kursi yoki robototexnika kurslari. Ish izlaydiganlar uchun navbatdagi qadam — GitHub'dagi bitta tugallangan, testli loyiha.
