«Kamida uch marta buyurtma bergan mijozlar». Shart bor, lekin u bitta qatorga emas, **guruhga** tegishli: buyurtmalar soni guruhlashdan keyingina ma'lum bo'ladi. `WHERE` bu yerda kech emas, aksincha, **erta**. Shu ish uchun `HAVING` bor.

## Nega WHERE yaramaydi

```sql run error
SELECT mijoz_id, COUNT(*) AS soni
FROM buyurtmalar
WHERE COUNT(*) >= 3
GROUP BY mijoz_id;
```

`WHERE` qatorlarni **bittalab** ko'radi, guruhlar hali yo'q. To'g'risi:

```sql run rows=4
SELECT mijoz_id, COUNT(*) AS soni
FROM buyurtmalar
GROUP BY mijoz_id
HAVING COUNT(*) >= 3;
```

## Ikki elak

| | `WHERE` | `HAVING` |
| --- | --- | --- |
| Qachon | Guruhlashdan **oldin** | Guruhlashdan **keyin** |
| Nimani tashlaydi | Qatorni | Butun guruhni |
| Ichida | Ustunlar | Yig'uvchi funksiyalar, guruh ustuni |

Ko'pincha ikkalasi birga kerak:

```sql run rows=2
SELECT mijoz_id, COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE holat = 'yetkazildi'
GROUP BY mijoz_id
HAVING SUM(summa) > 300000
ORDER BY jami DESC;
```

O'qilishi: yetkazilgan buyurtmalarni ol, mijoz bo'yicha yig', jami 300 mingdan oshganini qoldir.

Shartni joyidan ko'chirsangiz, **savol o'zgaradi**:

```sql run rows=2
SELECT mijoz_id, COUNT(*) AS soni
FROM buyurtmalar
WHERE summa > 200000
GROUP BY mijoz_id
HAVING COUNT(*) >= 2;
```

Bu «kamida ikki marta **200 mingdan katta** buyurtma bergan mijozlar». `summa > 200000` ni `HAVING SUM(summa) > 200000` ga almashtirsangiz: «**jami** 200 mingdan ko'p xarid qilgan va kamida ikki marta kelganlar». Ikkalasi ham ishlaydi, javoblari boshqa. Qaysi biri kerakligini so'rovdan emas, **savoldan** bilasiz.

## Qaysi biriga yozish

Shart bitta qatorga qarab tekshirilsa, uni doim `WHERE` ga yozing. `HAVING holat = 'bekor'` ham ba'zan ishlaydi, lekin baza keraksiz qatorlarni avval guruhlab, keyin tashlab yuboradi: katta jadvalda bu behuda ish.

## Takrorlarni topish

`HAVING` ning eng foydali ishlatilishi — ma'lumotdagi xatolarni qidirish. Masalan, bir xil familiyalilar:

```sql run rows=2
SELECT SUBSTR(ism, INSTR(ism, ' ') + 1) AS familiya, COUNT(*) AS soni
FROM mijozlar
GROUP BY familiya
HAVING COUNT(*) > 1;
```

Bir telefonga ikki mijoz yozilganmi, bitta buyurtma ikki marta kiritilganmi — hammasi shu andoza: `GROUP BY` noyob bo'lishi **kerak** bo'lgan ustun, `HAVING COUNT(*) > 1`. Natija bo'sh chiqsa, takror yo'q.

## Taxallus

`HAVING soni >= 3` SQLite va MySQL'da ishlaydi, PostgreSQL'da **xato**: u `HAVING` ni `SELECT` dan oldin bajaradi. Funksiyani takrorlash hamma joyda ishlaydi.

## Hech kim yo'q guruh

«Bir marta ham buyurtma bermagan mijozlar» savoliga `HAVING COUNT(*) = 0` javob bermaydi: `buyurtmalar` da bunday mijozning **qatori yo'q**, demak guruhi ham yo'q. Bu savol ikki jadvalni solishtirishni talab qiladi, u [LEFT JOIN](/sql/left-join) mavzusida yechiladi.

## Bitta guruh ustida

`GROUP BY` siz `HAVING` ham mumkin: butun jadval bitta guruh bo'ladi. SQLite'da shart faqat yig'uvchi funksiya bilan yozilganda ishlaydi:

```sql run rows=1
SELECT SUM(summa) AS jami
FROM buyurtmalar
HAVING SUM(summa) > 1000000;
```

Amalda kam uchraydi, ko'rsangiz hayron bo'lmang.

## Xulosa

- `WHERE` qatorni, `HAVING` guruhni saralaydi.
- Qatorga qarab tekshiriladigan shart doim `WHERE` da.
- Takrorlarni topish: `GROUP BY ... HAVING COUNT(*) > 1`.
- Taxallus o'rniga funksiyani takrorlang.

--- task
**Doimiy mijozlar**: yetkazilgan buyurtmalari **kamida ikkita** va ularning jami summasi **150 000 dan ko'p**. Ustunlar: `mijoz_id`, `soni`, `jami`. Jami kattasi birinchi.
--- starter
SELECT mijoz_id, COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE holat = 'yetkazildi' AND summa > 150000
GROUP BY mijoz_id;
--- checks
tartib
nomlar
--- solution
SELECT mijoz_id, COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE holat = 'yetkazildi'
GROUP BY mijoz_id
HAVING COUNT(*) >= 2 AND SUM(summa) > 150000
ORDER BY jami DESC;
--- expected
| mijoz_id | soni | jami |
| ---: | ---: | ---: |
| 6 | 3 | 775000 |
| 1 | 4 | 704500 |
| 3 | 2 | 257000 |
| 7 | 2 | 246000 |
| 2 | 2 | 226000 |
--- hints
- 150 000 har buyurtmaga emas, jamiga tegishli: HAVING ga o'tkazing.
- HAVING COUNT(*) >= 2 AND SUM(summa) > 150000. Keyin ORDER BY.

--- task
Qaysi mahsulotlar **eng ko'p dona** sotilgan? Buyurtma qatorlaridan: `mahsulot_id`, `dona` (jami soni), `buyurtma` (nechta buyurtmada uchragani). Faqat **10 donadan ko'p** sotilganlar. Donasi ko'pi birinchi, teng bo'lsa `mahsulot_id` bo'yicha.
--- starter
SELECT mahsulot_id, soni AS dona
FROM buyurtma_qatorlari
WHERE soni > 10;
--- checks
tartib
nomlar
--- solution
SELECT
  mahsulot_id,
  SUM(soni) AS dona,
  COUNT(*) AS buyurtma
FROM buyurtma_qatorlari
GROUP BY mahsulot_id
HAVING SUM(soni) > 10
ORDER BY dona DESC, mahsulot_id;
--- expected
| mahsulot_id | dona | buyurtma |
| ---: | ---: | ---: |
| 1 | 45 | 4 |
| 3 | 40 | 4 |
| 2 | 18 | 3 |
--- hints
- Har mahsulot uchun yig'indi: GROUP BY mahsulot_id, SUM(soni).
- Shart yig'indiga tegishli: HAVING SUM(soni) > 10.
