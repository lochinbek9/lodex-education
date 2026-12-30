// SQL kursining namuna bazasi: kichik do'kon. Har ishga tushirishda baza shu holatdan boshlanadi.
// Ma'lumot ataylab "notekis": telefoni va shahri yo'q mijozlar, buyurtma bermagan mijoz, sotilmagan mahsulot bor.
const S = null;
export const TABLES = [
  { name: 'mijozlar', about: "Do'kon mijozlari", cols: [['id', 'INTEGER', 'PRIMARY KEY'], ['ism', 'TEXT', 'NOT NULL'], ['shahar', 'TEXT'], ['telefon', 'TEXT'], ['royxat_sana', 'TEXT', 'NOT NULL']], rows: [
    [1, 'Aziza Karimova', 'Toshkent', '+998 90 000-00-01', '2026-01-15'],
    [2, 'Bekzod Aliyev', 'Samarqand', S, '2026-02-03'],
    [3, 'Dilnoza Rahimova', 'Toshkent', '+998 91 000-00-03', '2026-02-20'],
    [4, 'Eldor Yusupov', 'Buxoro', '+998 93 000-00-04', '2026-03-08'],
    [5, 'Feruza Aliyeva', 'Namangan', S, '2026-03-21'],
    [6, "G'ayrat Toshmatov", 'Toshkent', '+998 90 000-00-06', '2026-04-02'],
    [7, 'Hilola Nazarova', 'Samarqand', '+998 94 000-00-07', '2026-05-17'],
    [8, 'Ibrohim Sodiqov', "Farg'ona", '+998 97 000-00-08', '2026-06-09'],
    [9, 'Jamila Umarova', S, '+998 90 000-00-09', '2026-06-30'],
    [10, 'Kamol Ergashev', 'Buxoro', S, '2026-07-12'],
    [11, 'Laylo Karimova', 'Toshkent', '+998 99 000-00-11', '2026-08-25'],
    [12, 'Murod Aliyev', S, S, '2026-09-14'],
  ] },
  { name: 'mahsulotlar', about: "Sotuvdagi mahsulotlar. chegirma — foizda, qoldiq — ombordagi soni", cols: [['id', 'INTEGER', 'PRIMARY KEY'], ['nom', 'TEXT', 'NOT NULL'], ['turkum', 'TEXT', 'NOT NULL'], ['narx', 'INTEGER', 'NOT NULL'], ['qoldiq', 'INTEGER', 'NOT NULL'], ['chegirma', 'INTEGER']], rows: [
    [1, 'Daftar, 48 varaq', 'Kanselyariya', 6000, 120, 0],
    [2, 'Daftar, 96 varaq', 'Kanselyariya', 11000, 80, 10],
    [3, "Ruchka, ko'k", 'Kanselyariya', 3500, 300, S],
    [4, 'Rangli qalam, 12 ta', 'Kanselyariya', 24000, 45, S],
    [5, "Chizg'ich, 30 sm", 'Kanselyariya', 5000, 0, S],
    [6, 'Python darsligi', 'Kitob', 95000, 14, 20],
    [7, "O'tkan kunlar", 'Kitob', 48000, 25, S],
    [8, 'Kichkina shahzoda', 'Kitob', 36000, 30, 10],
    [9, "Ingliz tili lug'ati", 'Kitob', 72000, 8, S],
    [10, 'Maktab sumkasi', 'Sumka', 185000, 12, 15],
    [11, 'Noutbuk sumkasi', 'Sumka', 240000, 5, S],
    [12, 'Kalkulyator', 'Texnika', 68000, 18, S],
    [13, "Stol chirog'i", 'Texnika', 130000, 7, S],
    [14, 'Quloqchin', 'Texnika', 150000, 0, 30],
    [15, 'USB fleshka, 64 GB', 'Texnika', 90000, 22, 0],
  ] },
  { name: 'buyurtmalar', about: "Har qator — bitta buyurtma. summa — so'mda, yetkazildi — yetkazilgan sana", cols: [['id', 'INTEGER', 'PRIMARY KEY'], ['mijoz_id', 'INTEGER', 'NOT NULL REFERENCES mijozlar(id)'], ['sana', 'TEXT', 'NOT NULL'], ['holat', 'TEXT', 'NOT NULL'], ['tolov', 'TEXT', 'NOT NULL'], ['summa', 'INTEGER', 'NOT NULL'], ['yetkazildi', 'TEXT']], rows: [] },
  { name: 'buyurtma_qatorlari', about: "Buyurtma ichidagi mahsulotlar. narx — sotilgan paytdagi narx", cols: [['buyurtma_id', 'INTEGER', 'NOT NULL REFERENCES buyurtmalar(id)'], ['mahsulot_id', 'INTEGER', 'NOT NULL REFERENCES mahsulotlar(id)'], ['soni', 'INTEGER', 'NOT NULL'], ['narx', 'INTEGER', 'NOT NULL']], extra: 'PRIMARY KEY (buyurtma_id, mahsulot_id)', rows: [] },
  { name: 'xodimlar', about: "Do'kon xodimlari. boshliq_id — shu jadvaldagi boshqa xodimning id si", cols: [['id', 'INTEGER', 'PRIMARY KEY'], ['ism', 'TEXT', 'NOT NULL'], ['lavozim', 'TEXT', 'NOT NULL'], ['maosh', 'INTEGER', 'NOT NULL'], ['boshliq_id', 'INTEGER', 'REFERENCES xodimlar(id)'], ['ish_boshlagan', 'TEXT', 'NOT NULL']], rows: [
    [1, 'Nodira Saidova', 'Direktor', 15000000, S, '2024-02-01'],
    [2, 'Otabek Hamidov', "Sotuv bo'limi boshlig'i", 9500000, 1, '2024-03-15'],
    [3, 'Parizod Olimova', 'Sotuvchi', 5200000, 2, '2024-09-02'],
    [4, 'Rustam Jalilov', 'Sotuvchi', 5200000, 2, '2025-01-20'],
    [5, 'Sevara Tursunova', 'Sotuvchi', 4800000, 2, '2026-04-06'],
    [6, 'Temur Zokirov', "Ombor boshlig'i", 7800000, 1, '2024-05-10'],
    [7, 'Umida Rasulova', 'Omborchi', 4500000, 6, '2025-08-11'],
    [8, 'Yusuf Nurmatov', 'Kuryer', 4300000, 6, '2026-02-16'],
  ] },
];

// [id, mijoz, sana, holat, to'lov, yetkazildi, [[mahsulot, soni, narx], ...]] — summa qatorlardan hisoblanadi
const Y = 'yetkazildi', B = 'bekor', L = "yo'lda", N = 'yangi';
[
  [1, 1, '2026-08-03', Y, 'karta', '2026-08-05', [[1, 10, 6000], [3, 5, 3500]]],
  [2, 3, '2026-08-11', Y, 'naqd', '2026-08-12', [[10, 1, 185000]]],
  [3, 2, '2026-08-19', Y, 'karta', '2026-08-24', [[6, 1, 90000], [2, 3, 11000]]],
  [4, 1, '2026-08-24', Y, 'karta', '2026-08-26', [[10, 2, 185000], [4, 2, 24000]]],
  [5, 4, '2026-08-27', B, 'karta', S, [[13, 1, 130000]]],
  [6, 6, '2026-08-29', Y, 'naqd', '2026-08-30', [[1, 20, 6000], [2, 10, 11000], [3, 20, 3500], [5, 4, 5000]]],
  [7, 7, '2026-09-01', Y, 'karta', '2026-09-05', [[4, 1, 24000], [12, 1, 68000]]],
  [8, 5, '2026-09-04', Y, 'naqd', '2026-09-10', [[7, 1, 48000]]],
  [9, 8, '2026-09-12', Y, 'karta', '2026-09-17', [[14, 1, 150000], [15, 1, 90000]]],
  [10, 3, '2026-09-20', Y, 'karta', '2026-09-21', [[8, 2, 36000]]],
  [11, 1, '2026-10-02', Y, 'naqd', '2026-10-04', [[7, 1, 48000], [8, 1, 36000]]],
  [12, 9, '2026-10-09', B, 'naqd', S, [[14, 2, 150000]]],
  [13, 2, '2026-10-15', Y, 'karta', '2026-10-19', [[12, 1, 68000], [3, 10, 3500]]],
  [14, 6, '2026-10-28', Y, 'karta', '2026-10-29', [[15, 3, 90000]]],
  [15, 4, '2026-11-03', Y, 'naqd', '2026-11-09', [[6, 1, 95000]]],
  [16, 7, '2026-11-11', Y, 'karta', '2026-11-15', [[13, 1, 130000], [4, 1, 24000]]],
  [17, 3, '2026-11-18', B, 'karta', S, [[15, 1, 90000]]],
  [18, 1, '2026-11-25', Y, 'karta', '2026-11-27', [[6, 1, 95000], [1, 5, 6000]]],
  [19, 10, '2026-12-01', Y, 'naqd', '2026-12-07', [[2, 5, 11000], [3, 5, 3500]]],
  [20, 6, '2026-12-08', Y, 'karta', '2026-12-09', [[10, 1, 185000]]],
  [21, 8, '2026-12-15', L, 'karta', S, [[8, 3, 36000], [7, 1, 48000]]],
  [22, 3, '2026-12-19', L, 'naqd', S, [[13, 1, 130000]]],
  [23, 2, '2026-12-22', L, 'karta', S, [[4, 2, 24000], [1, 10, 6000]]],
  [24, 1, '2026-12-27', N, 'karta', S, [[14, 1, 150000], [15, 1, 90000]]],
].forEach(([id, m, sana, holat, tolov, yet, q]) => {
  TABLES[2].rows.push([id, m, sana, holat, tolov, q.reduce((a, [, n, x]) => a + n * x, 0), yet]);
  q.forEach(([p, n, x]) => TABLES[3].rows.push([id, p, n, x]));
});

const lit = v => (v == null ? 'NULL' : typeof v === 'number' ? v : `'${v.replace(/'/g, "''")}'`);
export const SEED = TABLES.map(t => `CREATE TABLE ${t.name} (${[...t.cols.map(c => c.filter(Boolean).join(' ')), t.extra].filter(Boolean).join(', ')});\nINSERT INTO ${t.name} VALUES ${t.rows.map(r => `(${r.map(lit).join(', ')})`).join(',\n')};`).join('\n');

// Tekshiruv yechimni o'zgargan ma'lumotda ham sinaydi: javobni qo'lda yozib qo'yish o'tmaydi
export const VARIANT = `
UPDATE mahsulotlar SET narx = narx + 7000, qoldiq = (qoldiq * 7 + 3) % 41 WHERE id % 3 = 0;
UPDATE mahsulotlar SET chegirma = CASE id % 4 WHEN 0 THEN NULL WHEN 1 THEN 25 ELSE chegirma END;
INSERT INTO mahsulotlar VALUES (16, 'Daftar, 12 varaq', 'Kanselyariya', 2500, 0, 5), (17, 'Bolalar kitobi', 'Kitob', 29000, 60, NULL), (18, 'Globus', 'Ko''rgazma', 210000, 3, NULL), (19, 'Python: 100 masala', 'Kitob', 118000, 2, 50);
UPDATE mijozlar SET shahar = NULL WHERE id = 3;
UPDATE mijozlar SET telefon = NULL WHERE id IN (6, 8);
UPDATE mijozlar SET telefon = '+998 90 000-00-22' WHERE id = 2;
INSERT INTO mijozlar VALUES (13, 'Anvar Karimov', 'Buxoro', '+998 95 000-00-13', '2026-02-11'), (14, 'Zuhra Alimova', 'Xiva', NULL, '2025-12-30'), (15, 'O''ktam Aliyev', 'Namangan', '+998 90 000-00-15', '2026-10-05');
UPDATE buyurtmalar SET holat = 'yetkazildi', yetkazildi = date(sana, '+9 days') WHERE id IN (17, 21);
UPDATE buyurtmalar SET holat = 'bekor', yetkazildi = NULL WHERE id IN (2, 11, 13);
UPDATE buyurtmalar SET tolov = 'naqd' WHERE id IN (4, 9, 18);
UPDATE buyurtmalar SET tolov = 'karta' WHERE id = 8;
INSERT INTO buyurtmalar VALUES (25, 13, '2026-10-30', 'yetkazildi', 'karta', 420000, '2026-11-02'), (26, 13, '2026-12-28', 'yangi', 'naqd', 5000, NULL), (27, 5, '2026-07-31', 'yetkazildi', 'naqd', 236000, '2026-08-02'), (28, 7, '2026-12-05', 'yetkazildi', 'karta', 29000, '2026-12-06');
INSERT INTO buyurtmalar VALUES (29, 6, '2026-12-29', 'yangi', 'karta', 118500, NULL), (30, 2, '2026-10-20', 'yetkazildi', 'naqd', 72000, '2026-10-22');
INSERT INTO buyurtma_qatorlari VALUES (29, 19, 1, 118000), (29, 3, 1, 500), (30, 9, 1, 72000), (25, 18, 2, 210000), (26, 16, 2, 2500), (27, 19, 2, 118000), (28, 17, 1, 29000), (21, 12, 1, 68000), (28, 3, 40, 3500);
UPDATE buyurtmalar SET summa = summa + 68000 WHERE id = 21;
UPDATE buyurtmalar SET summa = summa + 140000 WHERE id = 28;
UPDATE xodimlar SET maosh = maosh + 900000 WHERE id IN (3, 7);
INSERT INTO xodimlar VALUES (9, 'Zafar Omonov', 'Sotuvchi', 6100000, 2, '2026-10-01'), (10, 'Vazira Komilova', 'Hisobchi', 7000000, 1, '2025-03-03');
`;
