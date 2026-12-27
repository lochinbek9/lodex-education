Bu qo'llanma «AI: noldan amaliyotgacha» kursini guruhda o'tadigan mentor va o'qituvchi uchun. Bu yerda mashg'ulot rejasi, jonli tajribalar, o'quvchilar qoqiladigan joylar, muhokama savollari va baholash mezonlari bor. Nazariyaning o'zi darslarda, u takrorlanmaydi.

Kursda 6 modul, 66 dars bor. Reja 32 mashg'ulotga, har biri 90 daqiqaga mo'ljallangan: haftasiga ikki marta o'tilsa, 16 hafta. Mustaqil o'qish uchun platforma taxminan 27 soat ko'rsatadi, shuning uchun har mashg'ulotdan keyin uyga bitta dars qoladi.

| Modul | Mashg'ulot | Modul loyihasi |
| --- | --- | --- |
| 1. Ma'lumotdan modelgacha | 5 | Narx bashoratchisi |
| 2. Tasniflash va baholash | 5 | Ketadigan mijozni topish |
| 3. Daraxtlar, ansambllar, klasterlash | 5 | Kredit xavfi |
| 4. Neyron tarmoqlar noldan | 6 | Qo'lda yozilgan raqamlar |
| 5. Matn va til modellari | 6 | O'zbekcha hujjatlarda qidiruv |
| 6. Yakuniy loyihalar va ishga tayyorgarlik | 5 | Sotuv bashorati, murojaatlarni yo'naltirish |

## Boshlashdan oldin

**Kirish sinovi.** Kurs Python asoslarini talab qiladi. Birinchi mashg'ulotdan oldin 15 daqiqalik uch topshiriq bering: ro'yxatdagi musbat sonlarning o'rtachasi, lug'atda so'z sanash, ikki argumentli funksiya va unga ikkita tekshiruv. Ikkitasini yecha olmagan odam avval «Python: noldan murakkabgacha» kursining dastlabki to'rt modulini o'tsin. Buni ochiq ayting: aks holda u algoritm bilan emas, sintaksis bilan kurashadi.

**Matematika.** Kerak bo'ladigani: o'rtacha, daraja, funksiya grafigi, matritsani vektorga ko'paytirish, ehtimol. Hosila kursda ma'nosi orqali kiritiladi: «kirishni ozgina o'zgartirsak, natija qancha o'zgaradi». Isbot talab qilmang, lekin har formulani uchta son bilan qo'lda hisoblatib ko'ring.

**Mashg'ulot tuzilishi**

| Bosqich | Vaqt | Nima qilinadi |
| --- | --- | --- |
| Savol | 10 daq | Amaliy vaziyat, guruh taxmin aytadi |
| Tajriba | 20 daq | Kod ishga tushishidan oldin natija bashorat qilinadi |
| Platformadagi dars | 40 daq | Juftlikda: biri yozadi, biri shakllarni tekshiradi, yarmida almashadi |
| Tahlil | 15 daq | Natija nimani isbotlaydi va nimani isbotlamaydi |
| Yakun | 5 daq | Bitta gap: «Bugungi raqamga qachon ishonmayman?» |

**Butun kurs bo'yicha to'rt odat**

1. Koddan oldin shakl aytiladi: «`X` bu yerda (200, 3), `w` esa (3,)». Xatolarning katta qismi shu yerda topiladi.
2. Har modeldan oldin sodda asos hisoblanadi.
3. Sinov qismi bir marta, eng oxirida ochiladi.
4. Raqam yonida doim uch narsa turadi: qaysi ma'lumotda, nima bilan solishtirganda, qanchalik ishonchli.

**Texnik jihatlar.** Kod brauzerda ishlaydi. scikit-learn birinchi safar internetdan yuklanadi, uni mashg'ulotdan oldin har kompyuterda bir marta ishga tushirib qo'ying. Dastur 10 soniyada to'xtatiladi: o'quvchi daraxtlar yoki davrlar sonini keragidan ko'p oshirsa, xato emas, vaqt tugaydi. PyTorch brauzerda ishlamaydi, uning kodi darsda faqat o'qish uchun, uni kompyuterda yoki bulutdagi daftarda ko'rsating. O'quvchida darslar ketma-ket ochiladi, mentor hisobida esa hammasi ochiq: mavzuni oldindan ko'rib, topshiriqlarini o'zingiz yechib chiqing. Natija o'quvchining brauzerida saqlanadi, shuning uchun topshiriqni ekrandan qabul qiling.

**AI yordamchilar.** Kurs til modellari haqida ham bo'lgani uchun taqiq o'rniga qoida ma'qul: yordamchidan olingan har parcha belgilanadi, muallif uni qog'ozda kichik sonlar bilan tekshirib beradi.

## 1. Ma'lumotdan modelgacha

**Modul oxirida o'quvchi:** jadvalni tozalaydi, modelni sodda asos bilan solishtiradi, ortiqcha moslashish va ma'lumot sizishini tushuntiradi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | AI nima, belgilar va javob | `axis=0` ustunlar bo'yicha, `axis=1` satrlar bo'yicha |
| 2 | Tozalash, xatoni o'lchash | O'rtacha va mediana farqi, sodda asos |
| 3 | Chiziqli regressiya, gradient tushishi | Masshtablash va o'qish tezligi |
| 4 | O'qitish va sinov, kross-validatsiya | Sizish: sinov qismidan nima «sizib» chiqadi |
| 5 | Loyiha, modul testi | Bashorat o'qitishdagi sonlardan foydalanadi |

**Tajriba: yaxshi model qaysi?** O'n ikki nuqtaga turli darajali egri chiziq moslaymiz. Avval so'rang: 9-daraja yaxshiroq bo'ladimi?

```python
import numpy as np

rng = np.random.default_rng(1)
def olcham(n):
    x = rng.uniform(-1, 1, n)
    return x, np.sin(3 * x) + rng.normal(0, 0.2, n)

x, y = olcham(12)
x_sin, y_sin = olcham(500)
for daraja in (1, 3, 9):
    p = np.polyfit(x, y, daraja)
    oq = np.mean((np.polyval(p, x) - y) ** 2)
    sin = np.mean((np.polyval(p, x_sin) - y_sin) ** 2)
    print(daraja, round(float(oq), 3), round(float(sin), 3))
```

```text
1 0.169 0.203
3 0.018 0.051
9 0.004 1.354
```

Birinchi son o'qitish xatosi, ikkinchisi yangi ma'lumotdagi xato. O'qitish xatosi daraja bilan doim kamayadi, yangi ma'lumotdagisi esa bir joydan keyin keskin oshadi. Butun kursning asosiy rasmi shu.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Xato `nan` yoki juda katta | O'qish tezligi katta yoki belgilar masshtablanmagan | «Birinchi besh qadamda xato qanday o'zgardi?» |
| Gradient tushishi noto'g'ri nuqtaga boradi | `w` yangilangach, `b` gradienti yangi `w` bilan hisoblangan | «Ikkala gradient bir xil nuqtada olinganmi?» |
| Sinovdagi natija shubhali darajada yaxshi | O'rtacha va og'ish butun jadvaldan olingan | «Bu son hisoblanganda sinov qatorlari qatnashganmi?» |
| Asl jadval o'zgarib qoldi | `.copy()` qilinmagan | «Funksiyadan keyin asl massivni chiqaring» |

**Muhokama**

- Uy narxi modeli yangi tumanda ishlaydimi? *(Kafolat yo'q. Model faqat ko'rgan oralig'ida tekshirilgan.)*
- Asos MAE 38, model MAE 36. Modelni ishga tushirasizmi? *(Avval farq tasodif emasligini, keyin qo'llab-quvvatlash xarajatini hisoblash kerak. 6-modulda qaytamiz.)*
- «Maydon koeffitsiyenti 1,3» degani maydon narxni oshirishini isbotlaydimi? *(Yo'q, bu bog'liqlik. Sabab uchun boshqa dalil kerak.)*

**Qo'shimcha topshiriq.** O'z shahringizdagi 40–60 ta ochiq e'londan jadval tuzing: maydon, xona, qavat, narx. Telefon va ismlar yozilmasin, saytning foydalanish shartlari tekshirilsin. Hisobot bir bet: ma'lumot, bo'lish usuli, asos, model, ikki eng katta xato va ularning ehtimoliy sababi.

**Keyingi modulga o'tish sharti:** o'quvchi ma'lumot sizishiga o'zi misol keltiradi va kodda uni tuzatadi.

**Darslikdan:** [NumPy](/python/numpy), [Pandas](/python/pandas).

## 2. Tasniflash va modelni baholash

**Modul oxirida o'quvchi:** masalaga mos o'lchovni tanlaydi va qaror chegarasini xato narxi bilan asoslaydi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Ehtimol va chegara, log loss | Model ehtimol beradi, qarorni chegara beradi |
| 2 | Logistik regressiya | 1-modul bilan solishtirish: gradient shakli bir xil |
| 3 | Precision va recall, xato narxi | Avval narx, keyin chegara |
| 4 | ROC AUC, nomutanosib toifalar, softmax | AUC chegarani tanlamaydi |
| 5 | scikit-learn, loyiha, modul testi | Quvur sizishning oldini oladi |

**Tajriba: 99% aniqlikdagi foydasiz model.** Ming kishidan o'ntasi kasal. Natijani ko'rsatmasdan so'rang: 99% aniq modelni olasizmi?

```python
import numpy as np

y = np.array([1] * 10 + [0] * 990)
hech_kim = np.zeros(1000, dtype=int)
test = np.array([1] * 8 + [0] * 2 + [1] * 40 + [0] * 950)
for nom, h in (("hech kim", hech_kim), ("test", test)):
    tp = int(((h == 1) & (y == 1)).sum())
    belgilangan = int(h.sum())
    precision = tp / belgilangan if belgilangan else 0.0
    print(nom, float((h == y).mean()), round(precision, 3), tp / 10)
```

```text
hech kim 0.99 0.0 0.0
test 0.958 0.167 0.8
```

Ustunlar: aniqlik, precision, recall. Aniqligi pastroq test sakkiz bemorni topdi, «eng aniq» model esa hech kimni topmadi. Ikkinchi savol: test «kasal» degan odamlarning qanchasi haqiqatan kasal? 48 tadan 8 tasi. Shu sababli keyingi tekshiruv kerak bo'ladi.

**Xato narxi o'yini.** Guruhlarga vaziyat bering: spam filtri, saraton skriningi, firibgar to'lov, ish arizasi saralash. Har guruh ikki xil xatoning narxini aytadi va chegarani qaysi tomonga surishini asoslaydi. Oxirgisida qo'shimcha savol: narxni kim to'laydi, kompaniyami yoki nomzodmi?

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Precision va recall almashib ketadi | Maxrajlar yodlangan, ma'nosi emas | «Belgilanganlar ichidanmi yoki kasallar ichidanmi?» |
| `ln(0)` ogohlantirishi | Ehtimol aynan 0 yoki 1 | «Model bunga haqiqatan 100% ishonadimi?» |
| Chegara sinov qismida tanlangan | Uni sozlama deb hisoblamaydi | «Bu raqamni tanlash uchun qaysi qatorlarga qaradingiz?» |
| `C` oshirilsa, jazo kuchayadi deb o'ylaydi | `C` jazoning teskarisi | «Juda kichik `C` da vaznlar nimaga teng?» |

**Muhokama**

- AUC 0,85, lekin kompaniya zarar ko'ryapti. Qanday bo'lishi mumkin? *(Chegara noto'g'ri, narxlar hisobga olinmagan yoki ma'lumot o'zgargan. AUC faqat saralash sifatini o'lchaydi.)*
- Toifa vazni modelni «aqlliroq» qildimi? *(Odatda yo'q. Ehtimollar surildi, saralash deyarli o'sha-o'sha. Chegarani surish ham shunga o'xshash natija beradi.)*

**Qo'shimcha topshiriq.** Loyihadagi xato narxlarini uch xil qilib o'zgartiring: 20/200, 20/60, 100/200. Har biri uchun chegara, precision, recall va xarajat jadvalini tuzing. Rahbarga uch gapli tavsiya yozing: atama ishlatilmasin.

**Keyingi modulga o'tish sharti:** o'quvchi chalkashlik matritsasidan precision va recall ni qo'lda hisoblaydi va o'lchov tanlovini xato narxi bilan asoslaydi.

## 3. Daraxtlar, ansambllar va klasterlash

**Modul oxirida o'quvchi:** jadval ma'lumotida kuchli modelni sozlaydi, belgi muhimligini ehtiyotkorlik bilan o'qiydi, javobsiz ma'lumotdan guruh topadi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Qaror daraxti, uni noldan qurish | Rekursiya: tugun ichida yana daraxt |
| 2 | Tasodifiy o'rmon, gradient boosting | O'rmon mustaqil, boosting ketma-ket |
| 3 | Boostingni sozlash, belgilar muhimligi | Erta to'xtatish tekshiruv qismini talab qiladi |
| 4 | K-means, siluet, PCA | Masofa bor joyda masshtablash shart |
| 5 | Kredit loyihasi, modul testi | Muhimlik sabab degani emas |

**Kompyutersiz boshlang.** Bir varaqda 10 mijoz: daromad, qarz, to'lagan yoki to'lamagan. Juftlik eng yaxshi bitta savolni topadi («daromad 5 dan kattami?»), Ginisini qo'lda hisoblaydi. Keyin birinchi darsdagi kod shu ishni bajarganini ko'radi.

**Tajriba: masshtab guruhlarni o'zgartiradi.** To'rt mijoz: yoshi va daromadi (so'mda). Kim kimga o'xshash?

```python
import numpy as np

X = np.array([[20, 5_000_000], [21, 9_000_000], [60, 5_100_000], [61, 9_100_000]], dtype=float)
def yaqini(A, i):
    d = ((A - A[i]) ** 2).sum(axis=1)
    d[i] = np.inf
    return int(np.argmin(d))

Z = (X - X.mean(axis=0)) / X.std(axis=0)
print(yaqini(X, 0), yaqini(Z, 0))
yosh_ulushi = lambda A: ((A[0, 0] - A[2, 0]) ** 2) / ((A[0] - A[2]) ** 2).sum()
print(round(float(yosh_ulushi(X)), 4), round(float(yosh_ulushi(Z)), 4))
```

```text
2 1
0.0 0.9994
```

Birinchi satr — 20 yoshli mijozga eng yaqin qo'shnining raqami. Masshtabsiz hisobda bu 2-raqam, ya'ni 60 yoshli odam. Masshtablangach, 1-raqam, 21 yoshli tengdoshi. Ikkinchi satr sababini ko'rsatadi: 20 va 60 yoshli mijozlar orasidagi masofada yoshning ulushi avval nolga teng, keyin esa deyarli hammasi. So'mdagi katta sonlar 40 yillik farqni ko'rinmas qilib qo'ygan edi. K-means va PCA uchun bu hal qiluvchi, qaror daraxtiga esa ta'sir qilmaydi: u har belgini alohida bo'ladi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Rekursiya to'xtamaydi | Barg sharti bo'lishdan keyin tekshirilgan | «Eng kichik tugunda funksiya nima qaytaradi?» |
| Boosting bashorati noto'g'ri masshtabda | Bashoratda `lr` unutilgan | «O'qitishda har daraxt nimaga ko'paytirildi?» |
| Daraxtlar soni bittaga farq qiladi | `argmin` noldan sanaydi | «0-o'rin nechta daraxt degani?» |
| Har safar boshqa klaster raqamlari | Raqamlar shartli belgi | «Raqam o'zgardi, guruh tarkibi-chi?» |
| ID ustuni «eng muhim» chiqdi | Turli qiymati ko'p belgi oshirib ko'rsatiladi | «Yangi mijozning ID si nimani bildiradi?» |

**Muhokama**

- Qachon bitta daraxt o'rmondan afzal? *(Qarorni odamga tushuntirish kerak bo'lsa va aniqlikdagi farq kichik bo'lsa.)*
- K-means mijozlarni to'rt guruhga bo'ldi. Bu to'rt xil odam borligini isbotlaydimi? *(Yo'q. Nechta so'ralsa, shuncha guruh beradi. Barqarorlik va foydaliligi alohida tekshiriladi.)*
- Kredit modeli tumanni ishlatsa bo'ladimi? *(Tuman daromad yoki kelib chiqishning o'rnini bosib qolishi mumkin. Aniqlik oshsa ham, adolat va qonun masalasi qoladi.)*

**Qo'shimcha topshiriq.** Kredit loyihasidagi modelga bitta tasodifiy ustun qo'shing. Ichki muhimlik va aralashtirish usuli unga qanday baho berishini solishtiring. Xulosa ikki gap: qaysi biriga nega ko'proq ishonasiz?

**Keyingi modulga o'tish sharti:** o'quvchi o'rmon va boosting farqini rasm bilan tushuntiradi va masshtablash qayerda kerakligini aytadi.

## 4. Neyron tarmoqlar noldan

**Modul oxirida o'quvchi:** kichik tarmoqni NumPy'da yozadi, gradientni tekshiradi, o'qitish yurmasa, sababini tartib bilan qidiradi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Neyron va qatlam, zanjir qoidasi | Shakllar doskada yoziladi |
| 2 | Xatoni orqaga tarqatish | Eng qiyin dars: butun mashg'ulot unga |
| 3 | Tarmoqni o'qitish, boshlang'ich vaznlar | Avval bitta paketni yodlatib ko'rish |
| 4 | Optimizatorlar, regulyarizatsiya | Sinovda dropout o'chiriladi |
| 5 | Qatlamlar va PyTorch, konvolyutsiya | Bir xil shartnoma: `oldinga` va `orqaga` |
| 6 | Raqamlar loyihasi, modul testi | Ma'lumotni kengaytirish faqat o'qitish qismida |

**Orqaga tarqatishni qanday o'tish kerak.** Koddan boshlamang. Doskada bitta kirish, ikki yashirin neyron va bitta chiqish chizing, vaznlarga kichik butun sonlar bering. Guruh oldinga hisoblaydi. Keyin har strelka ustiga «bu qiymat 0,01 ga oshsa, xato qancha o'zgaradi?» degan savolga javob yoziladi. Shundan keyingina matritsa shakliga o'ting. Bitta mashg'ulot yetmasligi mumkin, bu normal.

**Tajriba: nega vaznlar noldan yoki bir xil sondan boshlanmaydi?**

```python
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(50, 2))
y = X[:, :1] * X[:, 1:]
def yashirin(W1, W2, qadam=200, lr=0.1):
    W1, W2 = W1.copy(), W2.copy()
    for _ in range(qadam):
        H = np.tanh(X @ W1)
        D = 2 * (H @ W2 - y) / len(X)
        g2, g1 = H.T @ D, X.T @ (D @ W2.T * (1 - H ** 2))
        W1, W2 = W1 - lr * g1, W2 - lr * g2
    return W1

bir_xil = yashirin(np.full((2, 3), 0.5), np.full((3, 1), 0.5))
tasodif = yashirin(rng.normal(0, 0.5, (2, 3)), rng.normal(0, 0.5, (3, 1)))
print(bool(np.allclose(bir_xil, bir_xil[:, :1])))
print(bool(np.allclose(tasodif, tasodif[:, :1])))
```

```text
True
False
```

Bir xil sondan boshlangan uch neyron 200 qadamdan keyin ham bir xil: ular bitta neyronning uch nusxasi. Tasodifiy boshlanish shu simmetriyani buzadi.

**O'qitish yurmasa, tekshirish tartibi.** Buni varaqqa chiqarib, devorga iling:

1. Boshlang'ich xato kutilganga yaqinmi? *(10 toifada taxminan ln 10 ≈ 2,30.)*
2. Tarmoq 10 ta misolni yodlay oladimi? Yodlay olmasa, xato kodda.
3. Qo'lda yozilgan gradient sonli gradientga mosmi?
4. O'qish tezligini 10 barobar kamaytirib va oshirib ko'ring.
5. Shundan keyingina tarmoqni kattalashtiring.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Shakllar mos kelmadi | Transponirlash joyi adashgan | «Gradient shakli vazn shakliga tengmi?» |
| Xato kod chiqarmay noto'g'ri o'qidi | Broadcasting `(n,)` va `(n, 1)` ni `(n, n)` qildi | «Har oraliq natijaning `shape` ini chiqaring» |
| Sinovda har safar boshqa javob | Dropout o'chirilmagan | «Bu qatlam sinovda nima qilishi kerak?» |
| Xato 2,3 da qotib qoldi | Vaznlar nol yoki tezlik juda kichik | «Birinchi qatlam gradienti nechchi?» |

**Muhokama**

- Faollashtirish funksiyasi olib tashlansa, 10 qatlamli tarmoq nimaga aylanadi? *(Bitta chiziqli qatlamga.)*
- Raqamlar modeli 98% aniq, bir piksel surilgan rasmda esa keskin yomonlashdi. Sinov noto'g'ri edimi? *(Sinov faqat o'zi o'lchagan savolga javob berdi. Unda surilgan rasmlar bo'lmagan.)*

**Qo'shimcha topshiriq.** O'z qo'lyozmangizdan 20 ta raqamni 8×8 ko'rinishga keltirib, modelga bering. Aniqlik darsdagidan ancha past chiqishi mumkin. Uchta sababni yozing va bittasini tuzatib ko'ring.

**Keyingi modulga o'tish sharti:** o'quvchi ikki qatlamli tarmoqda har gradientning shaklini yoddan aytadi va gradient tekshiruvini o'zi yozadi.

## 5. Matn va til modellari

**Modul oxirida o'quvchi:** o'zbekcha matnni tayyorlaydi, qidiruv sifatini o'lchaydi, til modeli javobini tekshiradigan dastur yozadi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Normallash, TF-IDF | Apostrof turlari |
| 2 | Matn tasnifi, BPE | Qo'shimchalar so'z sonini ko'paytiradi |
| 3 | So'z vektorlari, keyingi belgini bashorat qilish | Yaqin vektor ma'nodosh degani emas |
| 4 | Attention, kichik transformer | Sabab niqobi: kelajak ko'rinmaydi |
| 5 | Qidiruv, ishonchli dastur | Avval qidiruv, keyin model tekshiriladi |
| 6 | Loyiha, modul testi | «Javob yo'q» ham to'g'ri javob |

**Tajriba: ko'zga bir xil, kompyuterga uch xil.** Bu matnlarni ekranda ko'rsating va nechta har xil so'z borligini so'rang:

```python
sozlar = ["o'qish", "o\u02bbqish", "o\u2018qish"]
print(len(set(sozlar)))
print([hex(ord(s[1])) for s in sozlar])

def normal(s):
    for belgi in "\u02bb\u02bc\u2018\u2019\u0060":
        s = s.replace(belgi, "'")
    return s

print(len({normal(s) for s in sozlar}))
```

```text
3
['0x27', '0x2bb', '0x2018']
1
```

O'zbekcha matn bilan ishlaydigan har dastur shu qadamdan boshlanadi. Aks holda qidiruv to'g'ri yozilgan so'zni ham topmaydi.

**Til modeli o'yini.** Guruh «Bugun havo…» gapini navbat bilan bittadan so'z qo'shib davom ettiradi. Har kim faqat oldingi ikki so'zni ko'radi. Gap ravon, lekin ma'nosiz chiqadi. Keyin butun gap ochiladi va attention nima qo'shishi muhokama qilinadi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Sinov aniqligi oshib ketgan | Vektorlovchi sinov matnlarida ham o'qitilgan | «Lug'at qaysi matnlardan tuzildi?» |
| Attention kelajakka qarayapti | Niqob softmaxdan keyin qo'yilgan | «Har satr yig'indisi 1 ga tengmi?» |
| JSON o'qilmadi | Model javob atrofiga matn qo'shgan | «Model qoidaga amal qilmasa, dasturingiz nima qiladi?» |
| Qidiruv yomon, model almashtirilyapti | Kerakli bo'lak umuman topilmagan | «To'g'ri bo'lak birinchi uchtalikda bormi?» |

**Muhokama**

- Til modeli manba ko'rsatdi. Shu yetarlimi? *(Yo'q. Manba borligi va unda aynan shu fikr yozilgani alohida tekshiriladi.)*
- Hujjat ichida modelga qaratilgan buyruq bor. Kim javobgar? *(Modelga xavfli ruxsat bergan tizim muallifi. Himoya so'rovdagi iltimosga emas, ruxsatlarga quriladi.)*
- Perplexity past model foydali yordamchimi? *(Shart emas. U matnni yaxshi bashorat qiladi, to'g'ri javob berishi alohida o'lchanadi.)*

**Qo'shimcha topshiriq.** O'z muassasangizdagi 15–20 ta ochiq qoidadan qidiruv tizimi tuzing. 30 ta savol yozing, kamida 8 tasining javobi hujjatlarda bo'lmasin. Hisobotda recall@1, recall@3 va «javob yo'q» holatining aniqligi alohida ko'rsatiladi. Shaxsiy ma'lumotli hujjat ishlatilmasin.

**Keyingi modulga o'tish sharti:** o'quvchi qidiruv xatosini model xatosidan ajratib ko'rsatadi.

**Darslikdan:** [Regular ifodalar](/python/regex), [HTTP va API](/python/http-api).

## 6. Yakuniy loyihalar va ishga tayyorgarlik

**Modul oxirida o'quvchi:** vazifani biznes savolidan boshlaydi, natijani ishonch oralig'i bilan aytadi, modelni ishga tushirish va kuzatish rejasini yozadi.

| Mashg'ulot | Darslar | Diqqat |
| --- | --- | --- |
| 1 | Vazifani qo'yish, ma'lumotni tekshirish | Model kerak emas degan javob ham to'g'ri |
| 2 | Bootstrap, A/B sinov | Hajm oldindan hisoblanadi |
| 3 | Xizmatga aylantirish, kuzatuv, loyihalarni boshlash | Kirish tekshiruvi |
| 4 | Loyihalar, juftlikda ko'rib chiqish | Vaqt bo'yicha bo'lish |
| 5 | Himoya, texnik suhbat, yakuniy imtihon | Portfolio darsi uyga |

**Tajriba: erta qarashning narxi.** Ikki guruh **aynan bir xil**, farq yo'q. Sinov 20 kun davom etadi. Bir tahlilchi faqat oxirida qaraydi, boshqasi har kuni qarab, p < 0,05 bo'lgan zahoti «g'alaba» deb to'xtaydi. Har biri necha foiz hollarda yolg'on g'alaba e'lon qiladi?

```python
import numpy as np

rng = np.random.default_rng(3)
sinov, kun, odam = 4000, 20, 500
a = rng.binomial(odam, 0.1, (sinov, kun)).cumsum(axis=1)
b = rng.binomial(odam, 0.1, (sinov, kun)).cumsum(axis=1)
n = odam * np.arange(1, kun + 1)
u = (a + b) / (2 * n)
z = (b - a) / n / np.sqrt(2 * u * (1 - u) / n)
belgili = np.abs(z) > 1.96
print(round(float(belgili[:, -1].mean()), 2))
print(round(float(belgili.any(axis=1).mean()), 2))
```

```text
0.05
0.25
```

Bir marta qaralganda xato kelishilgan 5% atrofida. Har kuni qaralganda esa u bir necha barobar oshadi, vaholanki ma'lumot ham, formula ham bir xil. Shuning uchun hajm va to'xtash qoidasi sinovdan **oldin** yoziladi.

**Qayerda qoqiladi**

| Belgi | Sababi | So'raladigan savol |
| --- | --- | --- |
| Bitta ustun AUC si 0,99 | Javobdan keyin paydo bo'lgan ma'lumot | «Qaror paytida bu qiymat bormidi?» |
| Vaqtli qator tasodifiy bo'lingan | Odat bo'lib qolgan | «Model ertangi kunni bilib, kechagini bashorat qilyaptimi?» |
| p = 0,03 «97% ishonch» deb o'qilgan | p-qiymat ma'nosi teskari olingan | «Farq bo'lmasa, bunday natija qanchalik tez-tez chiqadi?» |
| PSI oshdi, darhol qayta o'qitildi | Sabab aniqlanmagan | «Birlik yoki manba o'zgarmaganmi?» |

**Yakuniy ish.** Platformadagi ikki loyihani hamma yechadi. Himoyaga bittasi yangi ma'lumot, yangi asos yoki yangi xato narxi bilan kengaytirilib olib chiqiladi. Hisobot ikki betdan oshmaydi.

**Baholash, 40 ball**

| Mezon | Ball | To'liq ball uchun |
| --- | --- | --- |
| Vazifa | 6 | Qaysi qaror o'zgarishi, xato narxi va kim uchunligi yozilgan |
| Ma'lumot | 7 | Manba, davr, cheklov; sizish tekshirilgan |
| Asos va o'lchov | 7 | Sodda asos bor, o'lchov xato narxiga mos |
| Tekshirish | 7 | To'g'ri bo'lish, sinov bir marta ochilgan, ishonch oralig'i ko'rsatilgan |
| Xatolar tahlili | 5 | Kamida 10 ta xato misol o'qilgan, sabablar guruhlangan |
| Kod | 4 | Boshidan qayta ishga tushganda shu natijani beradi |
| Himoya | 4 | Cheklovlarni o'zi aytadi, savolga dalil bilan javob beradi |

Model asosdan yaxshi chiqmagan, lekin buni to'g'ri isbotlagan ish to'liq ball olishi mumkin. Buni guruhga boshidanoq ayting: aks holda odamlar sinov qismini qayta-qayta ochib, chiroyli raqam qidiradi.

**Himoyada so'raladigan savollar**

- Natijangiz tasodif bo'lish ehtimolini qanday tekshirdingiz?
- Qaysi foydalanuvchi guruhida model yomonroq ishlaydi?
- Ishga tushgach, birinchi bo'lib qaysi raqamni kuzatasiz va qachon modelni to'xtatasiz?
- Bir hafta vaqt berilsa, modelni yaxshilaysizmi yoki ma'lumotni? Nega?

**Suhbatga tayyorgarlik.** Oxirgi mashg'ulotda juftlikda 20 daqiqalik sinov suhbati o'tkazing: 5 daqiqa loyiha haqida, 10 daqiqa asosiy tushunchalar, 5 daqiqa jonli kod. Suhbatdosh uchta narsani yozib beradi: aniq aytilgan, chalkash qolgan va qayta o'qish kerak bo'lgan mavzu.
