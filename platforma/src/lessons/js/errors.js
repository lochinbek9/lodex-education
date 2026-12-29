// Brauzer xatosining o'zbekcha izohi. Xabar matni brauzerga qarab farq qiladi: avval matn, keyin xato turi bo'yicha qidiriladi.
const HINTS = [
  [/(.+) is not defined|Can't find variable: (.+)/, m => `«${m[1] || m[2]}» nomi topilmadi. Imlosini tekshiring (katta-kichik harf farq qiladi) yoki uni let/const bilan e'lon qiling.`],
  [/Cannot access '(.+?)' before initialization|can't access lexical declaration '(.+?)' before/, m => `«${m[1] || m[2]}» e'lon qilingan satrdan oldin ishlatilgan. let va const o'zgaruvchisi e'lonidan keyingina ishlaydi.`],
  [/Assignment to constant variable|invalid assignment to const|Attempted to assign to readonly/, () => "const bilan e'lon qilingan nomga yangi qiymat berib bo'lmaydi. O'zgarishi kerak bo'lsa, let ishlating."],
  [/Identifier '(.+?)' has already been declared|redeclaration of \w+ (.+)/, m => `«${m[1] || m[2]}» nomi shu joyda ikki marta e'lon qilingan. Ikkinchisidan let/const ni olib tashlang yoki boshqa nom bering.`],
  [/Cannot (?:read|set) propert(?:y|ies) of (undefined|null)|(?:is|are) (undefined|null)$|(undefined|null) is not an object/, m => `Nuqtadan oldingi qiymat ${m[1] || m[2] || m[3]}, uning xossasi bo'lmaydi. O'sha qiymat qayerda berilishini tekshiring.`],
  [/(.+) is not a function/, m => `«${m[1]}» funksiya emas, uni () bilan chaqirib bo'lmaydi. Metod nomini va qiymat turini tekshiring.`],
  [/is not iterable/, () => "Bu qiymatni for..of bilan aylanib yoki ... bilan yoyib bo'lmaydi: u massiv, satr yoki boshqa iterator emas."],
  [/is not a constructor/, () => "new faqat klass yoki konstruktor funksiya bilan ishlaydi. Strelkali funksiya va metodlar konstruktor bo'la olmaydi."],
  [/Maximum call stack|too much recursion/, () => "Funksiya o'zini to'xtovsiz chaqiryapti. Rekursiyaning to'xtash shartini tekshiring."],
  [/Cannot mix BigInt/, () => "BigInt va oddiy sonni bitta amalda ishlatib bo'lmaydi. Birini Number(...) yoki BigInt(...) bilan aylantiring."],
  [/missing \) after argument list/, () => "Funksiya chaqiruvida yopuvchi qavs yoki vergul yetishmayapti."],
  [/Invalid or unexpected token|Invalid regular expression: missing|unterminated|string literal contains/i, () => "Qo'shtirnoq yopilmagan yoki kodda begona belgi bor."],
  [/Unexpected end of input|expected expression, got end/, () => "Kod oxirigacha yetib keldi, lekin qayerdadir } yoki ) yopilmagan."],
  [/Unexpected token|Unexpected identifier|Unexpected (?:string|number)/, () => "Shu joyda ortiqcha yoki yetishmayotgan belgi bor. Qavslar, vergul va qo'shtirnoqlarni tekshiring, xato bitta oldingi satrda bo'lishi ham mumkin."],
  [/in JSON|JSON\.parse|JSON Parse/, () => "Matn to'g'ri JSON emas: nomlar qo'shtirnoqda bo'lishi, oxirida ortiqcha vergul bo'lmasligi kerak."],
  [/Invalid array length|out of range|must be between/, () => "Son ruxsat etilgan oraliqdan tashqarida."],
];
const BY_NAME = {
  SyntaxError: "Kod yozilishida xato bor, shuning uchun dastur umuman boshlanmadi.",
  ReferenceError: "Bunday nom topilmadi. Imlosini va e'lon qilinganini tekshiring.",
  TypeError: "Qiymatning turi bu amalga mos emas.",
};
export function explainError(name, msg) {
  for (const [re, make] of HINTS) { const m = msg.match(re); if (m) return make(m); }
  return BY_NAME[name] || '';
}
