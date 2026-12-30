## insert

Nega `INSERT INTO mijozlar (ism, ...)` da ustunlar ro'yxati doim yoziladi?
+ Jadval o'zgarsa ham qiymatlar o'z ustuniga tushishi uchun
- Ro'yxatsiz `INSERT` SQL'da taqiqlangan
- Baza qatorni tezroq qidirib topishi uchun
- `id` ni qo'lda yozish majburiy bo'lgani uchun
> Ro'yxatsiz yozuv ustunlar soni va tartibiga bog'lanib qoladi.

## insert

Yangi qator qo'shildi, uning `id` si kerak. PostgreSQL va SQLite'da eng to'g'ri yo'l qaysi?
+ `INSERT ... RETURNING id`
- `SELECT MAX(id) FROM jadval`
- `SELECT COUNT(*) FROM jadval`
- `id` ni oldindan `MAX(id) + 1` deb hisoblash
> Orada boshqa odam ham qator qo'shsa, `MAX(id)` uning raqamini beradi.

## update-delete

`UPDATE` dan oldin nima qilish kerak?
+ Xuddi shu `WHERE` bilan `SELECT` yozib, qatorlarni ko'rish
- Jadvalni `DELETE` bilan tozalab, keyin qaytadan yozish
- `ORDER BY` bilan jadvalni tartiblab olish
- `COMMIT` yozib, eski holatni saqlash
> Qaysi va nechta qator o'zgarishini oldindan bilasiz. Muhim bazada buni tranzaksiya ichida qiling.

## update-delete

`UPDATE mijozlar SET telefon = '111' AND shahar = 'Buxoro' WHERE id = 2` nima qiladi?
+ Telefonga mantiqiy ifoda natijasini yozadi
- Ikkala ustunni ham to'g'ri yangilaydi
- Faqat shaharni yangilaydi
- Hamma mijozning shahrini o'zgartiradi
> Ustunlar vergul bilan ajratiladi. `AND` bilan SQLite va MySQL telefonga 0 yozib qo'yadi, PostgreSQL xato beradi.

## upsert

`ON CONFLICT (id) DO UPDATE SET narx = excluded.narx` da `excluded` nima?
+ Qo'shilmoqchi bo'lgan yangi qator
- Bazada turgan eski qator
- O'chirib tashlangan qatorlar ro'yxati
- To'qnashuvi yo'q qatorlar
> Eski qiymat jadval nomi bilan olinadi: `mahsulotlar.narx`.

## upsert

Fayl uzilish tufayli ikkinchi marta yuklandi. Takror qator paydo bo'lmasligi uchun nima yetadi?
+ Noyob kalit va `ON CONFLICT DO NOTHING`
- `SELECT DISTINCT` bilan o'qish
- `INSERT` dan keyin `ORDER BY`
- Faylni kechasi, yuklama kam paytda yuborish
> Bir necha marta bajarilsa ham natijasi o'zgarmaydigan amal idempotent deyiladi.

## tranzaksiya

Pul o'tkazmasining birinchi `UPDATE` i bajarildi, keyin server o'chdi, `COMMIT` bo'lmagan. Baza qayta yonganda nima ko'rinadi?
+ O'tkazmadan oldingi holat
- Pul yechilgan, lekin qo'shilmagan holat
- Pul ikkala hisobda ham bor holat
- Jadval qulflangan va o'qib bo'lmaydi
> Atomarlik: tasdiqlanmagan tranzaksiyadan iz qolmaydi.

## tranzaksiya

Oxirgi mahsulotni ikki kishi bir vaqtda olib qo'ymasligi uchun eng sodda himoya qaysi?
+ `UPDATE ... SET qoldiq = qoldiq - 1 WHERE id = 5 AND qoldiq >= 1`
- Avval `SELECT qoldiq`, keyin dasturda tekshirib, `UPDATE`
- `UPDATE` ni ketma-ket ikki marta yuborish
- `qoldiq` ni har kuni kechqurun qaytadan sanash
> Tekshirish va yozish bitta buyruqda. 0 qator o'zgarsa, mol tugagan.
