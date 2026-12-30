// SQLite xabarlarini o'zbekcha izohlash. ctx: { tables: {jadval: [ustunlar]}, src }
const near = (word, list) => {
  const w = word.toLowerCase();
  const dist = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  const best = list.map(x => [dist(w, x.toLowerCase()), x]).sort((a, b) => a[0] - b[0])[0];
  return best && best[0] <= Math.max(1, Math.floor(w.length / 3)) ? best[1] : null;
};
const WORDS = 'select from where order group having limit offset distinct between like join left inner union values insert update delete and not null'.split(' ');
const last = s => s.split('.').at(-1).replace(/^"|"$/g, '');

export function explain(msg, { tables, src }) {
  let m;
  if ((m = msg.match(/^no such column: (.+?)( - should this be.*)?$/))) {
    const name = last(m[1]), all = [...new Set(Object.values(tables).flat())], yes = near(name, all), owner = Object.keys(tables).filter(t => tables[t].includes(name));
    if (new RegExp(`\\bas\\s+${name.replace(/\W/g, '\\$&')}\\b`, 'i').test(src)) return `«${name}» — shu so'rovning o'zida berilgan nom. U yonidagi ustunlarda hali ko'rinmaydi: hisobni takrorlang.`;
    if (tables[name]) return `«${name}» — jadval nomi, bu yerda esa ustun kerak.`;
    if (owner.length) return `«${name}» ustuni bor, lekin u boshqa jadvalda: ${owner.join(', ')}. So'rovda (FROM) o'sha jadval qatnashmayapti yoki uning nomi boshqacha yozilgan.`;
    if (yes) return `«${name}» degan ustun yo'q. «${yes}» demoqchi bo'ldingizmi?`;
    return `«${name}» degan ustun yo'q. Matn yozmoqchi bo'lsangiz, uni bittalik qo'shtirnoqqa oling: '${name}'.`;
  }
  if ((m = msg.match(/^no such table: (.+)$/))) { const yes = near(last(m[1]), Object.keys(tables)); return `«${last(m[1])}» degan jadval yo'q.${yes ? ` «${yes}» demoqchi bo'ldingizmi?` : ` Bazadagi jadvallar: ${Object.keys(tables).join(', ')}.`}`; }
  if ((m = msg.match(/^no such function: (.+)$/))) return `«${m[1]}» degan funksiya SQLite'da yo'q. Nomini tekshiring: u boshqa bazaniki bo'lishi ham mumkin.`;
  if ((m = msg.match(/^ambiguous column name: (.+)$/))) return `«${last(m[1])}» ustuni bir nechta jadvalda bor. Qaysi biri ekanini nuqta bilan ayting: jadval.${last(m[1])}`;
  if (/^incomplete input/.test(msg)) return "So'rov tugallanmagan: yopilmagan qavs yoki davomi yozilmagan qism bor.";
  if ((m = msg.match(/^unrecognized token: "([\s\S]*)"$/))) return /^['"`]/.test(m[1]) ? "Qo'shtirnoq yopilmagan. Matn ichida ' bo'lsa, uni ikki marta yozing: 'O''tkan kunlar'." : `«${m[1]}» — SQL tushunmaydigan belgi yoki so'z. Matn bo'lsa, bittalik qo'shtirnoqqa oling.`;
  if ((m = msg.match(/^near "([\s\S]*)": syntax error$/))) {
    const w = m[1], words = src.match(/[A-Za-z]+/g) || [];
    const typo = words.filter(x => !WORDS.includes(x.toLowerCase()) && !tables[x] && !Object.values(tables).flat().includes(x)).map(x => [x, near(x, WORDS)]).find(x => x[1] && x[0].length > 3);
    if (/,\s*(from|where|order|group|having|limit)\b/i.test(src)) return "Shu so'zdan oldin ortiqcha vergul bor.";
    if (typo) return `«${typo[0]}» so'zi noto'g'ri yozilgan bo'lishi mumkin. ${typo[1].toUpperCase()} demoqchi bo'ldingizmi?`;
    if (/^where$/i.test(w)) return "WHERE noto'g'ri joyda: u FROM dan keyin, GROUP BY va ORDER BY dan oldin, bir marta yoziladi.";
    if ((src.match(/\bcase\b/gi) || []).length > (src.match(/\bend\b/gi) || []).length) return 'CASE yopilmagan: oxiriga END yozing.';
    if (/^(group|having|order|limit|from)$/i.test(w)) return "Bo'laklar tartibi buzilgan yoki oldingisi tugallanmagan. Tartib: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.";
    if (/^\d+$/.test(w) && new RegExp(`\\d[ ,]+${w}`).test(src)) return "Son ichida bo'sh joy yoki vergul bo'lmaydi: 100000 deb yozing.";
    return `Xato «${w}» yonida: undan oldingi so'zni tekshiring. Vergul, amal belgisi yoki nuqta-vergul tushib qolgan bo'lishi mumkin.`;
  }
  if ((m = msg.match(/^misuse of aggregate(?: function)?:? ?(.*)$/i))) return `${m[1] || 'Guruh funksiyasi'} bu yerda ishlamaydi: WHERE har qatorni alohida, guruhlashdan oldin tekshiradi. Guruh bo'yicha shart HAVING ga yoziladi.`;
  if (/^a GROUP BY clause is required before HAVING/.test(msg)) return "HAVING faqat guruhlangan so'rovda ishlaydi. Oddiy shart uchun WHERE yozing.";
  if (/ORDER BY term out of range/.test(msg)) return "ORDER BY dagi raqam ustunlar sonidan katta.";
  if ((m = msg.match(/^wrong number of arguments to function (.+?)\(\)/))) return `${m[1]}() ga berilgan qiymatlar soni noto'g'ri.`;
  if (/row value misused/.test(msg)) return "Bir necha qiymat ortiqcha qavsga olingan yoki bitta qiymat kerak joyda ro'yxat turibdi.";
  if (/sub-select returns/.test(msg)) return "Qavs ichidagi so'rov bu yerda faqat bitta ustun qaytarishi kerak.";
  if (/do not have the same number of result columns/.test(msg)) return "UNION, INTERSECT yoki EXCEPT ning ikkala tomonida ustunlar soni bir xil bo'lishi kerak.";
  if ((m = msg.match(/^table (\S+) has (\d+) columns? but (\d+) values? (?:were|was) supplied/))) return `${m[1]} jadvalida ${m[2]} ta ustun bor, siz ${m[3]} ta qiymat berdingiz. Ustunlar ro'yxatini yozing: INSERT INTO ${m[1]} (ustun, …) VALUES (…).`;
  if ((m = msg.match(/^(\d+) values for (\d+) columns/))) return `${m[2]} ta ustun sanalgan, qiymat esa ${m[1]} ta.`;
  if ((m = msg.match(/^table (\S+) has no column named (\S+)/))) { const yes = near(m[2], tables[m[1]] || []); return `${m[1]} jadvalida «${m[2]}» ustuni yo'q.${yes ? ` «${yes}» demoqchi bo'ldingizmi?` : ''}`; }
  if (/^misuse of window function/.test(msg)) return "OVER li funksiya bu yerda ishlamaydi: u WHERE, GROUP BY va HAVING dan keyin hisoblanadi. Uni WITH yoki ichki so'rovga olib, tashqarida saralang.";
  if (/^cannot start a transaction within a transaction/.test(msg)) return 'Tranzaksiya allaqachon ochiq. Avval COMMIT yoki ROLLBACK yozing.';
  if (/^cannot (commit|rollback) - no transaction is active/.test(msg)) return "Ochiq tranzaksiya yo'q: oldin BEGIN yozilmagan.";
  if (/^circular reference/.test(msg)) return "So'rov o'ziga ishora qilyapti. Rekursiya kerak bo'lsa, WITH RECURSIVE va UNION ALL yozing.";
  if (/^ON CONFLICT clause does not match/.test(msg)) return "ON CONFLICT dagi ustun kalit yoki UNIQUE bo'lishi kerak.";
  if ((m = msg.match(/^(table|view|index|trigger) (.+?) already exists/)) || (m = msg.match(/^there is already (?:a|an) (\w+) named (.+)$/))) return `«${last(m[2])}» allaqachon bor. Boshqa nom tanlang yoki avval eskisini DROP bilan o'chiring.`;
  if ((m = msg.match(/^duplicate column name: (.+)$/))) return `«${m[1]}» ustuni ikki marta yozilgan yoki jadvalda allaqachon bor.`;
  if (/^Cannot add a NOT NULL column with default value NULL/i.test(msg)) return "Jadvaldagi eski qatorlarda bu ustun bo'sh qolardi. NOT NULL ustunga DEFAULT qiymat bering.";
  if (/^Cannot add a (UNIQUE|PRIMARY KEY) column/i.test(msg)) return "SQLite tayyor jadvalga bunday ustun qo'shmaydi. Oddiy ustun qo'shib, keyin CREATE UNIQUE INDEX yozing.";
  if ((m = msg.match(/^cannot drop (?:column "(.+?)": )?(.+)$/i)) && /column|KEY|UNIQUE/i.test(msg)) return "Bu ustunni o'chirib bo'lmaydi: u kalit, UNIQUE yoki yagona ustun.";
  if ((m = msg.match(/^error in (view|index|trigger|table) (\S+)/))) return `Bu ustun yoki jadvaldan «${m[2]}» foydalanadi. Avval o'shani o'zgartiring yoki o'chiring.`;
  if ((m = msg.match(/^cannot modify (\S+) because it is a view/))) return `«${m[1]}» — ko'rinish (VIEW), unga yozib bo'lmaydi. O'zgarishni asl jadvalda qiling.`;
  if (/^foreign key mismatch/.test(msg)) return "Tashqi kalit ishora qilayotgan ustun PRIMARY KEY yoki UNIQUE bo'lishi kerak.";
  if ((m = msg.match(/^unknown column "(.+?)" in foreign key definition/))) return `Tashqi kalitda yozilgan «${m[1]}» ustuni bu jadvalda yo'q.`;
  if ((m = msg.match(/^cannot store (\w+) value in (\w+) column (\S+)/))) return `${last(m[3])} ustuni ${m[2]} turida, siz ${m[1]} yozdingiz. STRICT jadval noto'g'ri turni qabul qilmaydi.`;
  if ((m = msg.match(/^no such (index|view|trigger): (.+)$/))) return `«${last(m[2])}» topilmadi. Nomini tekshiring yoki IF EXISTS qo'shing.`;
  if ((m = msg.match(/^use DROP (\w+) to delete (\w+) (.+)$/))) return `«${m[3]}» — ${m[2]}, uni DROP ${m[1]} bilan o'chiring.`;
  if (/^UNIQUE constraint failed/.test(msg)) return "Bunday qiymatli qator allaqachon bor, takrorlab bo'lmaydi.";
  if ((m = msg.match(/^NOT NULL constraint failed: (.+)$/))) return `${last(m[1])} bo'sh qolishi mumkin emas.`;
  if (/^FOREIGN KEY constraint failed/.test(msg)) return "Bog'langan jadvalda bunday qator yo'q yoki unga boshqa qatorlar bog'langan.";
  if (/^CHECK constraint failed/.test(msg)) return "Qiymat jadvalda belgilangan shartga to'g'ri kelmadi.";
  if (/^constraint failed$/.test(msg)) return "Jadvalda bu cheklovga mos kelmaydigan eski qatorlar bor. Avval ularni toping va tuzating.";
  return null;
}
