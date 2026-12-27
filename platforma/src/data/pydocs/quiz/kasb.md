## pip
Har loyiha uchun alohida virtual muhit nima beradi?
+ Loyihalar bir kutubxonaning har xil versiyasini ishlata oladi
- Kod Python o'rnatilmagan boshqa kompyuterda ham ishlayveradi
- Paketlar internetdan tezroq yuklanadi
- Paketlarning xavfsizligi avtomatik tekshiriladi
> Muhitlar bir-biriga aralashmaydi, `requirements.txt` yoki lock-fayl esa uni boshqa kompyuterda takrorlaydi.

## loyiha-tuzilishi
Baza paroli qayerda turishi kerak?
+ Muhit o'zgaruvchisida yoki sirlar omborida
- `config.py` ichida, izoh bilan
- `pyproject.toml` faylida
- README faylida, jamoa uchun
> Sir kodga yozilsa, git tarixida abadiy qoladi. Kod faqat o'zgaruvchi nomini biladi.

## toza-kod
Funksiya hisobotni hisoblaydi, faylga yozadi va email yuboradi. Asosiy muammo nima?
+ Bitta funksiyada bir nechta mas'uliyat bor
- Funksiya nomi juda qisqa bo'ladi
- Funksiya sekin ishlashi aniq
- Funksiyada izoh yetishmaydi
> Hisobni alohida tekshirib bo'lmaydi, email o'zgarsa hisob kodi ham xavf ostida qoladi. Hisob va tashqi ta'sir ajratiladi.

## testlash
Bu testda `pytest` nimani tekshiradi?
```python nocheck
def test_bolish():
    with pytest.raises(ZeroDivisionError):
        bol(1, 0)
```
+ `bol(1, 0)` aynan shu istisnoni ko'tarishini
- `bol(1, 0)` nol qaytarishini
- `bol` hech qachon xato bermasligini
- `bol` ichida `try` borligini
> Istisno chiqmasa yoki boshqa turda chiqsa, test yiqiladi.

## testlash
Testda haqiqiy to'lov xizmati o'rniga soxta obyekt (mock) nega qo'yiladi?
+ Test tez, takrorlanadigan va tashqi xizmatdan mustaqil bo'lishi uchun
- Kod haqiqiy to'lov xizmati bilan ham to'g'ri ishlashini isbotlash uchun
- Kod qamrovini avtomatik oshirish uchun
- Testni yozmasa ham bo'lishi uchun
> Aksincha, mock haqiqiy xizmat bilan mosligini isbotlamaydi. Shuning uchun alohida integratsion testlar ham kerak.

## xato-qidirish
`except` blokida to'liq traceback'ni logga yozish uchun qaysi chaqiruv mos?
+ `logger.exception("To'lov o'tmadi")`
- `logger.info("To'lov o'tmadi")`
- `print("To'lov o'tmadi")`
- `logger.debug("To'lov o'tmadi")`
> `exception()` ERROR darajasida yozadi va traceback'ni qo'shadi. `error(..., exc_info=True)` ham shu ishni qiladi.

## git
Umumiy branch'ga allaqachon yuborilgan xato commit'ni qaysi buyruq bilan bekor qilish xavfsiz?
+ `git revert <commit>`
- `git reset --hard <commit>`
- `git rebase -i <commit>`
- `git commit --amend`
> `revert` teskari o'zgarishli yangi commit yaratadi, tarix saqlanadi. Qolgan uchtasi boshqalarda bor tarixni qayta yozadi.

## git
Parol commit qilinib, GitHub'ga yuborildi. Birinchi navbatda nima qilinadi?
+ Parol bekor qilinib, yangisi yaratiladi
- Fayl o'chirilib, yangi commit yuboriladi
- Fayl `.gitignore` ga qo'shiladi
- Repozitoriy nomi o'zgartiriladi
> Fayl o'chirilsa ham parol tarixda qoladi va uni kimdir ko'rgan bo'lishi mumkin. Avval sir bekor qilinadi, keyin tarix tozalanadi.

## sql
Buyurtmasi yo'q mijozlar ham ro'yxatda chiqishi uchun qaysi birlashtirish kerak?
+ `mijoz LEFT JOIN buyurtma`
- `mijoz INNER JOIN buyurtma`
- `mijoz CROSS JOIN buyurtma`
- `buyurtma LEFT JOIN mijoz`
> `LEFT JOIN` chap jadvalning hamma satrini qoldiradi, mos buyurtma bo'lmasa ustunlar `NULL` bo'ladi.

## sql
`WHERE telefon = NULL` sharti nega hech narsa topmaydi?
+ `NULL` bilan taqqoslash rost bermaydi, `IS NULL` kerak
- `NULL` faqat sonli ustunlarda ishlaydi
- `NULL` qo'shtirnoq ichida, matn ko'rinishida yozilishi kerak
- `telefon` ustunida indeks bo'lishi shart
> `NULL` "noma'lum" degani: noma'lum bilan taqqoslash natijasi ham noma'lum, `WHERE` esa faqat rost satrlarni oladi.

## sql
Indeks qo'shish nimani sekinlashtiradi?
+ Qo'shish va yangilashni
- Shart bo'yicha qidirishni
- Tartiblab o'qishni
- Birlashtirishni (JOIN)
> Har yozuvda indeks ham yangilanadi va joy oladi. Shuning uchun indeks ko'p qidiriladigan ustunlargagina qo'yiladi.

## http-api
Qaysi javobdan keyin so'rovni kutib, qayta yuborish mantiqli?
+ 503 Service Unavailable
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
> 5xx va 429 vaqtinchalik bo'lishi mumkin. Qolganlarida so'rovning o'zi noto'g'ri, takrorlash natijani o'zgartirmaydi.

## http-api
`requests.get(url)` chaqiruvida `timeout` berilmasa, qanday xavf bor?
+ Server jim qolsa, dastur cheksiz kutishi mumkin
- So'rov 5 soniyadan keyin o'zi uziladi
- Javob server o'rniga keshdan olinadi va eskirgan bo'ladi
- So'rov shifrlanmasdan yuboriladi
> `requests` da standart vaqt chegarasi yo'q. Har so'rovda `timeout` aniq yoziladi.

## fastapi
FastAPI'ga so'rov tanasida `yosh` maydoniga `"abc"` keldi, modelda esa `yosh: int`. Nima qaytadi?
+ 422 va qaysi maydon xatoligi
- 200 va `yosh` qiymati `None`
- 500 va traceback matni
- 404 va bo'sh javob
> Pydantic modeli funksiya chaqirilishidan oldin tekshiradi, handler kodi umuman ishga tushmaydi.

## xavfsizlik
SQL in'ektsiyasidan himoyalanishning to'g'ri usuli qaysi?
+ `execute("... WHERE nom = ?", (nom,))`
- `execute(f"... WHERE nom = '{nom}'")`
- `execute("... WHERE nom = '" + nom + "'")`
- `execute("... WHERE nom = '%s'" % nom)`
> Parametr so'rov matnidan alohida uzatiladi, baza uni hech qachon buyruq deb o'qimaydi. Qolgan uchtasi matnni qo'lda yopishtiradi.

## xavfsizlik
Foydalanuvchi parollari bazada qanday saqlanadi?
+ Tuzli va sekin xesh ko'rinishida (argon2, scrypt)
- SHA-256 xeshi ko'rinishida
- Shifrlangan holda, kaliti esa kod ichida saqlanadi
- Base64 ko'rinishida
> SHA-256 juda tez, uni soniyasiga milliardlab tekshirish mumkin. Sekin xesh va tuz tanlab topishni qimmatlashtiradi.

## deploy
Dockerfile'da nega avval `requirements.txt`, keyin qolgan kod nusxalanadi?
+ Kod o'zgarganda kutubxonalar qatlami keshdan olinadi
- Docker fayllarni alifbo tartibida nusxalashni talab qiladi
- Kutubxonalar kodsiz o'rnatilmaydi
- Shunda konteynerda parol saqlanmaydi
> Docker o'zgarmagan qatlamni qayta yig'maydi. Tartib teskari bo'lsa, har kichik o'zgarishda hamma paket qayta o'rnatiladi.

## ishga-tayyorlik
Boshlovchi dasturchi portfoliosida qaysi loyiha eng kuchli taassurot qoldiradi?
+ Ishlab turgan, testli va README'li bitta loyiha
- O'nta tugallanmagan loyiha
- Darslikdan aynan ko'chirilgan loyiha
- Kodi yopiq, faqat skrinshotlari ko'rsatilgan katta loyiha
> Ish beruvchi loyihani ochib, kodini va qarorlaringizni ko'radi. Oxiriga yetkazilgan bitta ish ko'p boshlanganidan ishonchliroq.
