// «Arduino va Elektronika asoslari» kursining virtual stoldagi darslari (5–8-sinf).
// Nomi va davomiyligi courses.js da, matn esa dars ochilganda yuklanadi.
//   body, guess, task, hints, extra, real — robot/mashqlar.js dagidek
//   desk — stol sozlamasi: parts (qutidagi qismlar), starter (tayyor sxema), blocks/cpp (boshlang'ich dastur),
//          needs, secs, presses, uses, verify — tekshiruv (lessons/arduino/check.js). Xato bo'lsa verify matn qaytaradi
import { ms, near, sec } from '../../lessons/arduino/check.js';

const w = (...x) => x.map(([a, b]) => ({ a, b }));
const cap = s => s[0].toUpperCase() + s.slice(1);
const LED8 = {   // 8-pin -> 220 Om -> qizil LED -> GND yo'lagi
  parts: [{ id: 'l1', type: 'led', color: 'qizil', at: 'c8' }, { id: 'r1', type: 'resistor', ohm: 220, at: 'd5' }],
  wires: w(['a5', 'D8'], ['a9', 'b-9'], ['b-1', 'GND1']),
};

// Tayyor robot: L298N (ENA 5, IN1 7, IN2 8, IN3 11, IN4 12, ENB 6) va masofa sensori (TRIG 9, ECHO 10)
const ROBOT = {
  parts: [{ id: 'm1', type: 'l298', at: 'j4' }, { id: 's1', type: 'sonar', at: 'j16' }],
  wires: w(['f4', 'D5'], ['f5', 'D7'], ['f6', 'D8'], ['f7', 'D11'], ['f8', 'D12'], ['f9', 'D6'], ['f10', 'b-10'], ['f16', '5V'], ['f17', 'D9'], ['f18', 'D10'], ['f19', 'b-19'], ['b-1', 'GND1']),
};
// Robot urilmadimi, yetarlicha yurdimi va bir joyda aylanib qolmadimi
function drove(h, end, need) {
  const { crash, dist, track } = h.r.world, span = k => Math.max(...track.map(p => p[k])) - Math.min(...track.map(p => p[k]));
  if (crash != null && crash / 1000 < end) return `Robot ${sec(crash / 1000)} o'tganda urildi. Chegarani kattaroq qiling yoki tez-tez o'lchang`;
  if (dist < 5) return h.segs(h.move).some(x => x.v !== '0,0') ? "Robot faqat joyida aylanyapti: yo'l ochiq bo'lsa, oldinga yursin" : "Robot joyidan qo'zg'almadi";
  if (dist < need) return `Robot urilmadi, lekin faqat ${Math.round(dist)} sm yurdi, ${need} sm kerak. Burilish yoki kutishlarni qisqartiring`;
  return Math.max(span('x'), span('y')) < 25 ? "Robot bir joyda aylanib qoldi: yo'l ochiq bo'lsa, to'g'ri yursin" : null;
}

// Holatlar ketma-ketligi: [[holat, davomiyligi], …] aylanib takrorlanadi
function cycle(segs, plan, name) {
  const s = segs.slice(0, -1);   // oxirgi bo'lak tugamagan bo'lishi mumkin
  if (s[0] && !s[0].v && s[0].to < 100) s.shift();
  if (s.length < plan.length + 1) return `Navbat takrorlanmadi: ${name(segs[0]?.v)} dan keyin ${segs.length > 1 ? "davomi yo'q" : "hech narsa o'zgarmadi"}`;
  for (let i = 0; i < s.length; i++) {
    const [v, t] = plan[i % plan.length], x = s[i], d = x.to - x.from;
    if (x.v !== v) return i ? `${cap(name(s[i - 1].v))}dan keyin ${name(v)} kerak edi, ${name(x.v)} chiqdi` : `Navbat ${name(v)}dan boshlanishi kerak, dasturda esa ${name(x.v)}`;
    if (!near(d, t)) return `${cap(name(v))} ${sec(d)} turdi, ${sec(t)} kerak`;
  }
  return null;
}

export const STOL = {
  d1: {
    body: `Bu darsda dastur yo'q: Arduino faqat **batareya** vazifasini bajaradi. Vazifamiz — tok yo'lini yopiq halqa qilib yig'ish:

**5V → rezistor → LED → GND**

## Breadboard qanday ulangan

- **a–e** qatorlari: bir ustundagi 5 ta teshik bir-biriga ulangan. **f–j** da ham shunday.
- O'rtadagi ariqcha yuqori va pastki yarmini ajratadi.
- Chetdagi uzun **+** va **−** yo'laklar boshidan oxirigacha ulangan.

Demak, ikki qismni ulash uchun ularning oyoqlarini *bitta ustunga* qo'yish yetadi, sim shart emas. Aksincha, bitta qismning ikkala oyog'i bitta ustunda bo'lsa, tok qismdan o'tmaydi, chetlab ketadi.

## LED ning ikki oyog'i

Uzun oyog'i — **anod (+)**, kaltasi — **katod (−)**. Tok faqat anoddan katodga o'tadi. Teskari qo'yilgan LED kuymaydi, shunchaki yonmaydi.

## Stolda ishlash

Qismni qutidan bosib qo'shing va sichqoncha bilan suring. Sim uchun bitta teshikni, keyin ikkinchisini bosing. Zanjir tayyor bo'lgach, **Tokni ulash** tugmasini bosing.`,
    guess: {
      q: "LED rezistorsiz, to'g'ridan-to'g'ri 5V va GND orasiga ulandi. Nima bo'ladi?",
      options: ["Odatdagidek yonadi", "Kuyadi", "Xira yonadi", "Plata uni o'zi himoya qiladi"], answer: 1,
      why: "LED ning o'z qarshiligi juda kichik. 5V da undan me'yordagidan o'n barobardan ko'p tok o'tadi va kristall kuyadi. Rezistor tokni cheklaydi. Virtual stolda buni xavfsiz sinab ko'rsangiz bo'ladi.",
    },
    task: "5V, rezistor, LED va GND dan yopiq zanjir yig'ing. LED me'yorda yonsin: tok 5–20 mA oralig'ida bo'lishi kerak.",
    hints: [
      "Rezistorning bir oyog'i va LED ning uzun oyog'i (+) bitta ustunda tursin: shunda ular ulanadi.",
      "Rezistorning bo'sh oyog'i turgan ustundan 5V ga, LED ning kalta oyog'i (−) turgan ustundan GND ga sim torting.",
      "Yonmasa, LED ni tanlab «Oyoqlarini almashtirish»ni bosing. Xira yonsa, rezistor qiymati katta: 220 Ω ni tanlang.",
    ],
    extra: "Rezistorni 1 kΩ ga, keyin 10 kΩ ga almashtiring. LED ni tanlab, toki necha mA bo'lganini yozib oling va Om qonuni bilan solishtiring: I = (5 − 2) / R.",
    real: "Zanjirni yig'ayotganda USB simini uzib qo'ying va ulashdan oldin 5V bilan GND to'g'ridan-to'g'ri tutashmaganini tekshiring.",
    desk: {
      parts: ['led', 'resistor'], code: false, needs: [{ type: 'led' }, { type: 'resistor' }], secs: 1,
      verify: h => {
        const l = h.led(), i = h.amps(l.id) * 1000;
        if (i < 0.05) return h.dark(l);
        if (i < 5) return `LED yonyapti, lekin xira: tok ${i.toFixed(1).replace('.', ',')} mA. Kichikroq rezistor kerak`;
        return i > 20 ? `Tok ${i.toFixed(1).replace('.', ',')} mA — ko'p. Kattaroq rezistor qo'ying` : null;
      },
    },
  },
  d2: {
    body: `Oldingi zanjirda LED doim yonib turardi. Uni dastur boshqarishi uchun plusni 5V dan emas, **raqamli pindan** olamiz: pin 5V beradi yoki bermaydi, buni dastur hal qiladi.

Sxema tayyor: LED **8-pin**ga rezistor orqali ulangan. Endi dastur kerak. U ikki qismdan iborat:

- **setup** — plata yonganda *bir marta* bajariladi. Bu yerda pinning vazifasini aytamiz: \`pinMode(8, OUTPUT)\`.
- **loop** — *to'xtovsiz takrorlanadi*. Oxiriga yetgach, yana boshidan boshlanadi.

| Buyruq | Nima qiladi |
| --- | --- |
| \`digitalWrite(8, HIGH)\` | pinga 5V beradi, LED yonadi |
| \`digitalWrite(8, LOW)\` | pinni 0V qiladi, LED o'chadi |
| \`delay(1000)\` | 1000 millisekund, ya'ni 1 soniya kutadi |

Dasturni **Bloklar** oynasida yig'asiz. Har blok qaysi C++ buyrug'iga aylanishini **C++** oynasida ko'rasiz.`,
    guess: {
      q: "loop ichida uch buyruq bor: yoqish, 1 soniya kutish, o'chirish. O'chirishdan keyin kutish yo'q. Ko'zga nima ko'rinadi?",
      options: ["LED bir marta yonib o'chadi", "LED har soniyada miltillaydi", "LED umuman yonmaydi", "LED doim yonib turgandek"], answer: 3,
      why: "O'chirishdan keyin loop darhol boshidan boshlanadi va LED yana yonadi. U soniyaning milliondan bir necha ulushida o'chib turadi, ko'z buni sezmaydi.",
    },
    task: "LED 1 soniya yonsin, 0,5 soniya o'chsin va shu holat to'xtovsiz takrorlansin.",
    hints: [
      "setup ichiga: 8-pin rejimi OUTPUT.",
      "loop ichiga to'rt blok: 8-pin HIGH, kutish, 8-pin LOW, kutish.",
      "delay millisekundda o'lchaydi: 1 soniya = 1000, yarim soniya = 500.",
    ],
    extra: "Kutish vaqtlarini 100, keyin 20 va 5 qiling. Qaysi qiymatdan boshlab miltillash ko'zga ko'rinmay qoladi?",
    real: "Xuddi shu dastur haqiqiy platada ham ishlaydi: C++ oynasidagi kodni Arduino IDE ga ko'chiring. 13-pindagi kichik «L» chirog'i bilan sxemasiz ham sinash mumkin.",
    desk: {
      parts: ['led', 'resistor'], starter: LED8, needs: [{ type: 'led' }], secs: 8, uses: ['delay'],
      verify: h => {
        const l = h.led();
        if (!h.ever(l.id)) return h.dark(l);
        const s = h.segs(h.lit(l.id));
        if (s.at(-1).v && s.at(-1).to - s.at(-1).from > 2500) return "LED yondi, lekin o'chmayapti (yoki o'chgani sezilmayapti)";
        if (!s.at(-1).v && s.at(-1).to - s.at(-1).from > 2500) return "LED bir marta yonib o'chdi, takrorlanmadi. Buyruqlar loop ichidami?";
        return cycle(s, [[true, 1000], [false, 500]], v => (v ? 'yongan holat' : "o'chgan holat"));
      },
    },
  },
  d3: {
    body: `Endi uchta LED: qizil, sariq va yashil. Har biri *alohida pinga* va *o'z rezistoriga* ulanadi.

## GND bitta, LED uchta

Uchala katodni GND ga ulash kerak. Shuning uchun GND dan **−** yo'lakka bitta sim tortamiz, keyin har bir LED ning minusini shu yo'lakka ulaymiz. Yo'lak boshidan oxirigacha bitta tugun, shuning uchun hammasi GND ga tushadi.

Qizil LED tayyor: 8-pin. Sariq va yashilni xuddi shunday o'zingiz qo'shasiz, pinlarni o'zingiz tanlaysiz (0 va 1 dan tashqari: ular kompyuter bilan aloqa uchun band).

## Navbat

Svetoforda bir paytda *faqat bitta* chiroq yonadi. Demak, har qadam uch ishdan iborat: chiroqni yoqish, kutish, **o'chirish**. O'chirish unutilsa, chiroqlar ustma-ust yonib qoladi.`,
    guess: {
      q: "Uchala LED ga bitta umumiy rezistor qo'yilsa va svetofor to'g'ri dasturlangan bo'lsa, u ishlaydimi?",
      options: ["Yo'q, qisqa tutashuv bo'ladi", "Yo'q, faqat qizil yonadi", "Ha, chunki bir paytda faqat bittasi yonadi", "Ha, lekin LED lar kuyadi"], answer: 2,
      why: "Bir paytda bitta LED yonsa, umumiy rezistor yetadi. Lekin ikkitasi birga yonsa, tok ular orasida bo'linadi va yorug'lik o'zgaradi. Shuning uchun odatda har LED ga alohida rezistor qo'yiladi.",
    },
    task: "Svetofor yig'ing: qizil 3 soniya → yashil 3 soniya → sariq 1 soniya, keyin yana qizil. Bir paytda faqat bitta chiroq yonsin.",
    hints: [
      "Qizil LED sxemasini namuna qiling: pin → rezistor → LED ning plusi, LED ning minusi → − yo'lak.",
      "setup ichida uchala pinni ham OUTPUT qiling. Bitta pin unutilsa, o'sha LED yonmaydi.",
      "loop ichida 9 ta blok bo'ladi: har chiroq uchun HIGH, kutish, LOW.",
    ],
    extra: "Haqiqiy svetofordek qiling: yashil o'chishidan oldin uch marta miltillasin. «… marta takrorlash» bloki yordam beradi.",
    real: "Haqiqiy LED larda ranglar rezistor bilan ham har xil yorqinlikda ko'rinadi: yashil va ko'k odatda yorqinroq.",
    desk: {
      parts: ['led', 'resistor'], starter: LED8, secs: 24,
      needs: ['qizil', 'sariq', 'yashil'].map(color => ({ type: 'led', color })),
      verify: h => {
        const all = ['qizil', 'sariq', 'yashil'];
        for (const c of all) if (!h.ever(h.led(c).id)) return h.dark(h.led(c));
        const s = h.segs(sol => all.filter(c => h.lit(h.led(c).id)(sol)).join('+'));
        const two = s.find(x => x.v.includes('+'));
        if (two) return `${cap(two.v.replaceAll('+', ' va '))} bir paytda yondi. Keyingisini yoqishdan oldin oldingisini o'chiring`;
        const gap = s.find((x, i) => i && !x.v);
        if (gap) return `${sec(gap.to - gap.from)} davomida hech bir chiroq yonmadi`;
        return cycle(s, [['qizil', 3000], ['yashil', 3000], ['sariq', 1000]], v => v || "o'chgan holat");
      },
    },
  },
  d4: {
    body: `Shu paytgacha pinlar faqat *chiqarardi*. Endi pin **o'qiydi**: tugma bosilganmi yoki yo'qmi.

## Havoda qolgan pin

Tugma bosilmaganda uning ikki tomoni uzilgan bo'ladi. Pin hech narsaga ulanmay qoladi va antennadek atrofdagi shovqinni ushlaydi: qiymat goh 0, goh 1 bo'ladi. Buni «havoda qolgan pin» deyiladi.

## INPUT_PULLUP

Yechim — pinni kuchsiz rezistor orqali 5V ga tortib qo'yish. Arduino ichida bunday rezistor bor, uni \`pinMode(2, INPUT_PULLUP)\` yoqadi. Tugmaning ikkinchi tomoni GND ga ulanadi:

| Tugma | 2-pin nimani ko'radi | \`digitalRead(2)\` |
| --- | --- | --- |
| bosilmagan | ichki rezistor orqali 5V | \`HIGH\` |
| bosilgan | to'g'ridan-to'g'ri GND | \`LOW\` |

E'tibor bering: bosilganda **LOW**. Bu avvaliga g'alati, lekin tashqi rezistor kerak bo'lmaydi.

## Tugmaning oyoqlari

Tugmada 4 ta oyoq bor, lekin ular ikki juft: ariqchaning ikki yonidagi (ustma-ust turgan) oyoqlar doim ulangan. Bosilganda **chap juft o'ng juft bilan** ulanadi. Shuning uchun simlarni *turli ustunlarga* ulang.`,
    guess: {
      q: "INPUT_PULLUP ishlatildi. Dastur: agar digitalRead(2) == HIGH bo'lsa, LED ni yoq, aks holda o'chir. Tugma bosilmagan. LED nima qiladi?",
      options: ["Yonib turadi", "O'chib turadi", "Miltillaydi", "Kuyadi"], answer: 0,
      why: "Bosilmaganda pin ichki rezistor orqali 5V ga ulangan, ya'ni HIGH. Shart rost, LED yonadi va tugma bosilganda o'chadi — teskari ishlaydigan tugma.",
    },
    task: "Tugma qo'shing: bosib turilganda LED yonsin, qo'yib yuborilganda o'chsin. Holatni dastur digitalRead bilan o'qisin.",
    hints: [
      "Tugmaning chap ustunidan 2-pinga, o'ng ustunidan − yo'lakka (GND) sim torting.",
      "setup: 2-pin INPUT_PULLUP, 8-pin OUTPUT.",
      "loop: agar 2-pin qiymati = LOW bo'lsa, 8-pin HIGH, aks holda 8-pin LOW. Bu yerda delay kerak emas.",
    ],
    extra: "INPUT_PULLUP o'rniga oddiy INPUT qo'yib, dasturni ishga tushiring va tugmaga tegmay LED ga qarang. Nima ko'ryapsiz va nega?",
    real: "Haqiqiy tugma bosilganda kontakt bir necha millisekund «sakraydi». Bu darsda sezilmaydi, lekin bosishlarni sanaganda xato beradi.",
    desk: {
      parts: ['led', 'resistor', 'button'], starter: LED8, secs: 8, needs: [{ type: 'led' }, { type: 'button' }], uses: ['digitalRead'],
      presses: [[1000, 1800], [3000, 3300], [5000, 6500]],
      verify: h => {
        const l = h.led(), on = h.lit(l.id);
        if (!h.ever(l.id)) return h.r.wrote.size && h.r.read.size ? `Tugma bosilganda LED yonmadi. ${h.dark(l)}` : h.dark(l);
        let early = 0, late = 0, n = 0;
        for (let t = 150; t < h.end; t += 25) {
          const p = h.desk.presses.find(([a, b]) => t >= a && t < b), edge = h.desk.presses.some(([a, b]) => (t >= a && t < a + 120) || (t >= b && t < b + 120));
          if (edge) continue;
          n++;
          if (!p && h.at(on, t)) early++;
          if (p && !h.at(on, t)) late++;
        }
        if (early && late) return early + late > n * 0.9 ? 'Teskari ishlayapti: bosilmaganda yonadi, bosilganda o\'chadi. Bosilgan tugma LOW beradi' : "LED tugmaga mos ishlamayapti: goh yonadi, goh o'chadi";
        if (early) return "Tugma qo'yib yuborilganda ham LED yonib turibdi";
        return late ? 'Tugma bosib turilganda LED yonmay qoldi' : null;
      },
    },
  },
  d5: {
    body: `**RGB LED** — bitta g'ilof ichidagi uchta LED: qizil (**R**), yashil (**G**) va ko'k (**B**). Uning 4 ta oyog'i bor: har rangga bittadan va umumiy minus. Eng uzun oyog'i — umumiy katod (−), u GND ga ulanadi.

Ekranlar ham shunday ishlaydi: ko'z bir-biriga juda yaqin turgan ranglarni *aralashgan* holda ko'radi.

| R | G | B | Ko'rinadigan rang |
| --- | --- | --- | --- |
| ✓ | | | qizil |
| ✓ | ✓ | | sariq |
| | ✓ | ✓ | havorang |
| ✓ | | ✓ | binafsha |
| ✓ | ✓ | ✓ | oq |

Bu bo'yoq aralashtirish emas: bo'yoqda qizil bilan yashil jigarrangga yaqin chiqadi, yorug'likda esa sariq.

Har rang oyog'i **alohida rezistor** orqali o'z piniga ulanadi: bu yerda uchalasi bir paytda yonishi mumkin.`,
    guess: {
      q: "Dastur qizilni yoqdi, 1 soniya kutdi, keyin yashilni ham yoqdi, lekin qizilni o'chirmadi. Ikkinchi soniyada qaysi rang ko'rinadi?",
      options: ["Yashil", "Qizil", "Binafsha", "Sariq"], answer: 3,
      why: "Pin yangi buyruq kelguncha oldingi holatini saqlaydi. Qizil yonib turibdi, ustiga yashil qo'shildi — sariq. Svetoforda bu xato edi, bu yerda esa aynan kerak.",
    },
    task: "RGB LED ranglari almashsin: qizil → sariq → binafsha, har biri 1 soniyadan, to'xtovsiz.",
    hints: [
      "Uchta rezistor: R, G va B oyoqlarining har biri uchun. Umumiy oyoq (−) to'g'ridan-to'g'ri GND ga.",
      "Sariq = R + G, binafsha = R + B. Demak, R doim yonib turadi, faqat G va B almashadi.",
      "Bir qadamdan ikkinchisiga o'tishda nimani yoqish va nimani o'chirish kerakligini jadval qilib yozib oling.",
    ],
    extra: "Qolgan ranglarni ham qo'shing: yashil, havorang, ko'k va oq. Hammasi bo'lib nechta har xil rang chiqadi?",
    real: "Do'konda umumiy anodli RGB LED ham uchraydi: uning umumiy oyog'i 5V ga ulanadi va ranglar HIGH da emas, LOW da yonadi.",
    desk: {
      parts: ['rgb', 'resistor'], secs: 11, needs: [{ type: 'rgb' }],
      verify: h => {
        const p = h.r.parts.find(x => x.type === 'rgb'), names = { r: 'qizil', g: 'yashil', b: "ko'k" };
        const label = { '': "o'chgan holat", r: 'qizil', g: 'yashil', b: "ko'k", rg: 'sariq', rb: 'binafsha', gb: 'havorang', rgb: 'oq' };
        for (const c of 'rgb') if (!h.ever(`${p.id}.${c}`)) return h.dark(p, { a: c, k: 'k' }, `RGB LED ning ${names[c]} rangi`, `${p.id}.${c}`);
        return cycle(h.segs(sol => [...'rgb'].filter(c => h.lit(`${p.id}.${c}`)(sol)).join('')), [['r', 1000], ['rg', 1000], ['rb', 1000]], v => label[v ?? '']);
      },
    },
  },
  d6: {
    body: `**Passiv buzzer** ichida yupqa plastina bor. Unga tok berib-uzib tursak, u tebranadi va havoni silkitadi — biz buni tovush deb eshitamiz.

Tebranish tezligi — **chastota**, gers (Hz) bilan o'lchanadi: 440 Hz — sekundiga 440 marta. Chastota katta bo'lsa, tovush *ingichka*, kichik bo'lsa *yo'g'on*.

| Buyruq | Nima qiladi |
| --- | --- |
| \`tone(6, 660)\` | 6-pinda 660 Hz tovushni boshlaydi |
| \`tone(6, 660, 300)\` | 300 ms chaladi va o'zi to'xtaydi |
| \`noTone(6)\` | tovushni o'chiradi |

Muhim nozik joy: \`tone\` dasturni **kutdirmaydi**. U tovushni boshlab, darhol keyingi buyruqqa o'tadi. Ikki notani ketma-ket chalish uchun orasiga \`delay\` kerak, aks holda ikkinchi nota birinchisini darhol almashtiradi.

Buzzerga rezistor shart emas: uning o'z qarshiligi yetarli.`,
    guess: {
      q: "Dasturda ketma-ket ikki buyruq: tone(6, 660, 300) va tone(6, 520, 500). Orasida delay yo'q. Nima eshitiladi?",
      options: ["660 Hz, keyin 520 Hz", "Ikkala tovush birga", "Faqat 520 Hz", "Hech narsa"], answer: 2,
      why: "tone kutib turmaydi: ikkinchi buyruq birinchisidan bir necha mikrosekund keyin keladi va uni almashtiradi. Birinchi notani eshitib ulgurmaysiz.",
    },
    task: "Eshik qo'ng'irog'i: tugma bosilganda buzzer 660 Hz ni 300 ms, keyin 520 Hz ni 500 ms chalsin. Tugma bosilmasa, jim tursin.",
    hints: [
      "Buzzerning + oyog'i pinga, − oyog'i GND ga. Tugma — oldingi darsdagidek, INPUT_PULLUP bilan.",
      "loop: agar tugma LOW bo'lsa → 660 Hz 300 ms, 300 ms kutish, 520 Hz 500 ms, 500 ms kutish.",
      "Kutish vaqti notaning davomiyligiga teng bo'lsin, shunda notalar ustma-ust tushmaydi.",
    ],
    extra: "O'z ohangingizni yozing. Notalar: do 262, re 294, mi 330, fa 349, sol 392, lya 440, si 494 Hz.",
    real: "Aktiv buzzer ham bor: u oddiy HIGH bilan bitta tovush chiqaradi, tone bilan ohang chalib bo'lmaydi. Passivining ostida odatda yashil platasi ko'rinadi.",
    desk: {
      parts: ['buzzer', 'button', 'led', 'resistor'], secs: 8, needs: [{ type: 'buzzer' }, { type: 'button' }], uses: ['tone', 'digitalRead'],
      presses: [[1500, 1700], [4500, 4650]],
      verify: h => {
        const z = h.r.parts.find(x => x.type === 'buzzer');
        const s = h.segs(sol => sol.buzz[z.id] || 0, 10).filter(x => x.v), hz = x => `${x.v} Hz ${ms(x.to - x.from)}`;
        if (!s.length) return h.r.used.has('tone') ? 'Tugma bosildi, lekin buzzer jim. Buzzer simlari va tugma pinini tekshiring' : "Buzzer jim: dasturda tone yo'q";
        const quiet = s.find(x => !h.desk.presses.some(([a, b]) => x.from >= a - 5 && x.from < b + 900));
        if (quiet) return "Tugma bosilmaganda ham tovush chiqdi";
        for (const [a] of h.desk.presses) {
          const m = s.filter(x => x.from >= a - 5 && x.from < a + 2500);
          if (!m.length) return 'Tugma ikkinchi marta bosilganda tovush chiqmadi';
          if (m[0].v !== 660) return `Birinchi nota 660 Hz bo'lishi kerak, ${hz(m[0])} chalindi`;
          if (!near(m[0].to - m[0].from, 300, 40)) return `Birinchi nota 300 ms bo'lishi kerak, ${hz(m[0])} chalindi`;
          if (!m[1] || m[1].v !== 520) return m[1] ? `Ikkinchi nota 520 Hz bo'lishi kerak, ${hz(m[1])} chalindi` : 'Ikkinchi nota (520 Hz) chalinmadi';
          if (!near(m[1].to - m[1].from, 500, 40)) return `Ikkinchi nota 500 ms bo'lishi kerak, ${hz(m[1])} chalindi`;
          if (m[1].from - m[0].to > 150) return `Ikki nota orasida ${ms(m[1].from - m[0].to)} jimlik bor`;
          if (m[2]) return 'Tugma bir marta bosildi, ohang esa bir necha marta chalindi';
        }
        return null;
      },
    },
  },
  d7: {
    body: `Tugma faqat ikki holatni biladi. **Potensiometr** esa — buraladigan qarshilik: tovush balandligi yoki chiroq yorqinligini buraydigan murvat aynan shu.

## Uch oyoq

Ikki chetki oyog'i 5V va GND ga ulanadi. O'rta oyog'i — **surgich**: u qayerga burilganiga qarab 0V dan 5V gacha istalgan kuchlanishni beradi. Uni **analog** pinga ulaymiz: A0–A5.

## Kuchlanishdan songa

\`analogRead(A0)\` kuchlanishni 0 dan 1023 gacha songa aylantiradi:

| Murvat | Kuchlanish | \`analogRead(A0)\` |
| --- | --- | --- |
| boshida | 0 V | 0 |
| yarmida | 2,5 V | ≈ 512 |
| oxirida | 5 V | 1023 |

Bu sonni istalgan joyda ishlatsa bo'ladi: solishtirish, hisoblash yoki, masalan, \`delay\` ichiga qo'yish mumkin.

Analog pin uchun \`pinMode\` yozish shart emas. Stol ostidagi surgich murvatni buraydi, uni dastur ishlab turganda ham surish mumkin.`,
    guess: {
      q: "Dastur LED ni yoqadi, delay(analogRead(A0)) kutadi, o'chiradi va yana shuncha kutadi. Murvat 0 ga burildi. LED qanday ko'rinadi?",
      options: ["O'chib qoladi", "Sekin miltillaydi", "To'liq yorqinlikda yonadi", "Xiraroq yonib turgandek"], answer: 3,
      why: "Kutish 0 ms bo'lgani uchun LED juda tez yonib-o'chadi. Vaqtning taxminan yarmida yongani uchun ko'z uni xiraroq, lekin to'xtovsiz yonib turgandek ko'radi. PWM darsida aynan shu hodisadan foydalanamiz.",
    },
    task: "LED miltillasin, tezligini esa potensiometr boshqarsin: yonib turish ham, o'chib turish ham analogRead(A0) millisekunddan bo'lsin.",
    hints: [
      "Potensiometrning chetki oyoqlari: biri 5V, ikkinchisi − yo'lak. O'rta oyog'i — A0.",
      "loop: 8-pin HIGH → A0 qiymaticha kutish → 8-pin LOW → A0 qiymaticha kutish.",
      "Bloklarda «A0 analog qiymati» blokini «ms kutish» ichidagi 1000 sonining o'rniga qo'ying.",
    ],
    extra: "Eng sekin holatda ham sekundiga kamida 2 marta miltillaydigan qiling: qiymatni 4 ga bo'lib ko'ring. Potensiometrning chetki oyoqlari almashtirilsa nima o'zgaradi?",
    real: "Potensiometrda odatda qarshiligi yozilgan bo'ladi (masalan, B10K). O'rta oyoqni 5V yoki GND ga adashib ulamang: murvat chetga burilganda qisqa tutashuv bo'ladi.",
    desk: {
      parts: ['pot', 'led', 'resistor'], kit: ['pot'], starter: LED8, secs: 10, needs: [{ type: 'pot' }, { type: 'led' }], uses: ['analogRead'],
      env: [[0, { pot: 0.25 }], [4500, { pot: 0.7 }]],
      verify: h => {
        const l = h.led(), why = h.potWhy();
        if (why) return why;
        if (!h.ever(l.id)) return h.dark(l);
        const s = h.segs(h.lit(l.id)), part = (a, b) => s.filter(x => x.from > a && x.to < b), one = part(300, 4500), two = part(5600, 9900);
        if (!one.length || !two.length) return 'LED miltillamayapti: kutish vaqti juda uzun yoki bitta holat tushib qolgan';
        const fits = (list, v) => list.every(x => near(x.to - x.from, v, 45));
        if ([[0.25, 0.7], [0.75, 0.3]].some(([a, b]) => fits(one, a * 1023) && fits(two, b * 1023))) return null;
        const avg = list => list.reduce((n, x) => n + x.to - x.from, 0) / list.length;
        if (near(avg(one), avg(two), 60)) return "Potensiometr burildi, miltillash tezligi esa o'zgarmadi";
        const bad = one.find(x => !near(x.to - x.from, 256, 45)) || two[0];
        return `Murvat buralganda tezlik o'zgaryapti, lekin vaqt mos emas: LED ${ms(bad.to - bad.from)} ${bad.v ? 'yondi' : "o'chib turdi"}. Yonish ham, o'chish ham analogRead qiymatiga teng bo'lsin`;
      },
    },
  },
  d8: {
    body: `Oldingi darsda murvat burilganda A0 da qanday son turganini *taxmin* qildingiz. Dastur o'zi ko'rayotgan qiymatni yozib bersa-chi? Buning uchun **Serial Monitor** bor: Arduino USB simi orqali matn yuboradi, kompyuter uni oynada ko'rsatadi.

| Buyruq | Nima qiladi |
| --- | --- |
| \`Serial.begin(9600)\` | aloqani ochadi, *setup* ichida bir marta |
| \`Serial.print(x)\` | yozadi va shu qatorda qoladi |
| \`Serial.println(x)\` | yozadi va yangi qatorga o'tadi |

Matn qo'shtirnoqda yoziladi, o'zgaruvchi yoki o'qilgan qiymat esa qo'shtirnoqsiz: \`Serial.print("A0")\` ekranga A0 harflarini chiqaradi, \`Serial.print(analogRead(A0))\` esa o'lchangan sonni.

## Nega bu muhim

Datchik noto'g'ri ishlasa, sabab simdami yoki shartdami? Ekrandagi son darhol javob beradi. Muhandislar xatoni aynan shunday qidiradi: avval *qiymatni ko'rish*, keyin tuzatish.

\`delay\` siz yozilsa, sekundiga yuzlab qator chiqib, oynani o'qib bo'lmaydi. Shuning uchun o'lchovlar orasida pauza qo'yiladi.`,
    guess: {
      q: "analogRead(A0) hozir 700 qaytaradi. Serial.println(\"analogRead(A0)\"); buyrug'i ekranga nima yozadi?",
      options: ["analogRead(A0)", "700", "Hech narsa, xato chiqadi", "0 va 1 lar"], answer: 0,
      why: "Qo'shtirnoq ichidagi hamma narsa — oddiy matn, buyruq emas. U qanday yozilgan bo'lsa, shunday chiqadi. Qiymat kerak bo'lsa, qo'shtirnoqsiz yozing.",
    },
    task: "Potensiometr qiymatini har yarim soniyada Serial Monitorga alohida qatorda yozing. Murvatni burib, sonlar o'zgarishini kuzating.",
    hints: [
      "setup ichiga Serial aloqani boshlash bloki kerak, usiz hech narsa yozilmaydi.",
      "loop ichida ikki ish: A0 qiymatini yangi qator bilan yozish va 500 ms kutish.",
      "Oldiga izoh qo'shsangiz ham bo'ladi: «A0: » matni shu qatorda qolsin, son esa yangi qator bilan. Son qatorning oxirida tursin.",
    ],
    extra: "Sonni voltga aylantiring: qiymat * 5.0 / 1023. C++ oynasida 5.0 o'rniga 5 yozib ko'ring: natija nega 0 dan 5 gacha butun son bo'lib qoldi (yoki umuman noto'g'ri chiqdi)?",
    real: "Arduino IDE da oyna o'ng yuqoridagi lupa belgisi bilan ochiladi. Undagi tezlik ham 9600 bo'lishi kerak, aks holda tushunarsiz belgilar chiqadi. Tools → Serial Plotter shu sonlardan grafik chizadi.",
    desk: {
      parts: ['pot'], kit: ['pot', 'serial'], secs: 7, needs: [{ type: 'pot' }], uses: ['analogRead'],
      env: [[0, { pot: 0.3 }], [3500, { pot: 0.8 }]],
      verify: h => {
        const why = h.potWhy();
        if (why) return why;
        const all = h.numbers(0, 7000);
        if (!all.length) return h.r.row ? "Qiymatlar bitta qatorga ketma-ket yozilyapti: println yoki «va yangi qator» kerak" : 'Serial Monitor bo\'sh: dastur hech narsa yozmadi';
        const text = all.find(x => Number.isNaN(x.v));
        if (text) return `«${text.text}» qatorida son yo'q: o'qilgan qiymat qo'shtirnoqsiz yoziladi`;
        const gaps = all.slice(1).map((x, i) => x.t - all[i].t), gap = gaps.reduce((a, b) => a + b, 0) / (gaps.length || 1);
        if (!gaps.length || !near(gap, 500, 45)) return gaps.length ? `Qatorlar orasi ${sec(gap)}, 0,5 soniya kerak` : 'Faqat bitta qator yozildi. Buyruqlar loop ichidami?';
        const ok = [[0.3, 0.8], [0.7, 0.2]].some(([a, b]) => h.numbers(100, 3400).every(x => near(x.v, a * 1023, 4)) && h.numbers(3600, 7000).every(x => near(x.v, b * 1023, 4)));
        return ok ? null : `Yozilgan son (${all[0].v}) A0 dagi haqiqiy qiymatga mos emas`;
      },
    },
  },
  d9: {
    body: `Raqamli pin faqat 0V yoki 5V beradi, o'rtasi yo'q. Shunday bo'lsa ham LED ni yarim yorqinlikda yoqish mumkin.

## PWM — tez yoqib-o'chirish

Pin sekundiga taxminan 500 marta yonib-o'chadi. Ko'z miltillashni sezmaydi, faqat *o'rtachasini* ko'radi. Yoniq turgan ulushi qancha katta bo'lsa, LED shuncha yorqin:

| Buyruq | Yoniq ulushi |
| --- | --- |
| \`analogWrite(9, 0)\` | 0% |
| \`analogWrite(9, 64)\` | 25% |
| \`analogWrite(9, 128)\` | 50% |
| \`analogWrite(9, 255)\` | 100% |

Bu faqat **~** belgili pinlarda ishlaydi: 3, 5, 6, 9, 10, 11.

## Ikki xil o'lchov

\`analogRead\` 0–**1023** beradi, \`analogWrite\` esa 0–**255** oladi. Orasini \`map\` moslaydi:

\`map(qiymat, 0, 1023, 0, 255)\` — «0…1023 oralig'idagi qiymatni 0…255 oralig'iga o'tkaz».

Bu yerda 1023 kelsa 255, 512 kelsa 127 chiqadi.`,
    guess: {
      q: "LED ga analogWrite(9, 128) berildi. Shu paytda 9-pindagi kuchlanishni juda tez asbob bilan o'lchasak, nima ko'ramiz?",
      options: ["Doimiy 2,5 V", "Goh 0 V, goh 5 V", "Doimiy 5 V", "Sekin o'sib boruvchi kuchlanish"], answer: 1,
      why: "Pin 2,5 V bera olmaydi. U vaqtning yarmida 5V, yarmida 0V bo'ladi, o'rtachasi 2,5 V. Oddiy multimetr aynan shu o'rtachani ko'rsatadi, shuning uchun adashtirishi mumkin.",
    },
    task: "Potensiometr LED yorqinligini boshqarsin: bir chetda LED o'chiq, o'rtada yarim yorqin, ikkinchi chetda to'liq yorqin.",
    hints: [
      "Tayyor sxemada LED 8-pinga ulangan, unda PWM yo'q. Simni o'chirib, 9-pinga qayta torting.",
      "Zanjir: A0 qiymati → 0…1023 dan 0…255 ga o'tkazish → 9-pinga PWM. Uchala blok bir-birining ichiga kiradi.",
      "delay ham, HIGH/LOW ham kerak emas: loop to'xtovsiz o'qib, to'xtovsiz yozadi.",
    ],
    extra: "map o'rniga qiymatni 4 ga bo'lib ko'ring: 1023 / 4 nechaga teng? Yana bir tajriba: map siz to'g'ridan-to'g'ri analogRead qiymatini bering. Murvatning qaysi joyida natija kutilgandan farq qiladi?",
    real: "Ko'z yorqinlikni to'g'ri chiziq bo'yicha sezmaydi: 0 dan 64 gacha farq juda katta, 192 dan 255 gacha esa deyarli bilinmaydi.",
    desk: {
      parts: ['pot', 'led', 'resistor'], kit: ['pot'], starter: LED8, secs: 6, needs: [{ type: 'pot' }, { type: 'led' }], uses: ['analogRead', 'analogWrite'],
      env: [[0, { pot: 0 }], [2000, { pot: 0.5 }], [4000, { pot: 1 }]],
      verify: h => {
        const l = h.led(), why = h.potWhy();
        if (why) return why;
        if (!h.ever(l.id)) return h.dark(l);
        const at = t => h.at(sol => sol.leds[l.id]?.avg ?? 0, t), max = Math.max(...h.r.log.map(x => x.sol.leds[l.id]?.peak ?? 0)), v = [at(1500) / max, at(3500) / max, at(5500) / max];
        const [lo, hi] = v[0] <= v[2] ? [v[0], v[2]] : [v[2], v[0]], pct = x => `${Math.round(x * 100)}%`;
        if (hi - lo < 0.1) return "Murvat buralganda yorqinlik o'zgarmayapti";
        if (v[1] < 0.03 || v[1] > 0.97) return `Murvat o'rtada, LED esa ${v[1] < 0.5 ? "o'chiq" : "to'liq yoniq"}. analogWrite 0–255 oladi, analogRead esa 1023 gacha beradi: oraliqni o'tkazish kerak`;
        if (lo > 0.03) return `Murvat chetda, LED esa hali ${pct(lo)} yorqinlikda: butunlay o'chishi kerak`;
        if (hi < 0.95) return `Eng yorqin holat ${pct(hi)}: to'liq (255) bo'lishi kerak`;
        return near(v[1], 0.5, 0.08) ? null : `Murvat o'rtada, yorqinlik esa ${pct(v[1])}: taxminan 50% kerak`;
      },
    },
  },
  d10: {
    body: `**Fotorezistor** — yorug'likni sezadigan qarshilik. Yorug'da qarshiligi kichik (taxminan 1–2 kΩ), qorong'ida juda katta (o'nlab kΩ va undan ko'p).

Lekin Arduino qarshilikni emas, *kuchlanishni* o'lchaydi. Qarshilikni kuchlanishga aylantirish kerak.

## Kuchlanish bo'lgich

Fotorezistor va 10 kΩ rezistorni ketma-ket ulaymiz:

**5V → fotorezistor → (A0 shu yerga) → 10 kΩ → GND**

5V ikki qarshilik orasida *bo'linadi*: qaysi biri katta bo'lsa, kuchlanishning ko'p qismi unda qoladi. Yorug'da fotorezistor kichik, A0 da kuchlanish baland. Qorong'ida aksincha, past.

## Chegarani qanday tanlash kerak

«Qorong'i» necha degani? Buni o'ylab topmang, **o'lchang**: qiymatni Serial Monitorga yozing, yorug' va qorong'i holatdagi sonlarni ko'ring va ularning o'rtasidan chegara tanlang. Muhandislar datchikni shunday sozlaydi, bu **kalibrlash** deyiladi.`,
    guess: {
      q: "Fotorezistor va 10 kΩ rezistorning o'rni almashtirildi: 5V → 10 kΩ → A0 → fotorezistor → GND. Qorong'i tushganda A0 dagi son qanday o'zgaradi?",
      options: ["Kamayadi", "O'zgarmaydi", "Ortadi", "Doim 1023 bo'ladi"], answer: 2,
      why: "Endi A0 fotorezistordagi kuchlanishni o'lchaydi. Qorong'ida uning qarshiligi, demak, unda qoladigan kuchlanish ham ortadi. Ikkala sxema ham to'g'ri, faqat shart belgisi teskari bo'ladi.",
    },
    task: "Tungi chiroq yasang: yorug'da LED o'chiq tursin, qorong'i tushsa o'zi yonsin, yorug' bo'lsa yana o'chsin.",
    hints: [
      "Fotorezistorning bir oyog'i 5V da, ikkinchi oyog'i A0 bilan bir ustunda. Shu ustundan 10 kΩ rezistor GND ga ketadi. Rezistorni bosib, qiymatini 10 kΩ qiling.",
      "Avval faqat o'qib, Serial ga yozing. Stol ostidagi «Yorug'lik» surgichini 10% va 85% ga qo'yib, ikkala sonni yozib oling.",
      "Chegara — ikki sonning o'rtasi. loop: agar A0 < chegara bo'lsa, LED HIGH, aks holda LOW.",
    ],
    extra: "Yorug'likni aynan chegara yonida ushlab turing. Haqiqiy hayotda bulut o'tganda chiroq miltillab ketadi. Ikki chegara qo'ying: masalan, 400 dan pastda yonsin, 600 dan yuqorida o'chsin, orasida esa oldingi holati saqlansin.",
    real: "LED ning yorug'i fotorezistorga tushmasin: chiroq yonadi, datchik «yorug'» deb o'chiradi, yana qorong'i bo'ladi va hokazo.",
    desk: {
      parts: ['ldr', 'led', 'resistor'], kit: ['ldr', 'serial'], starter: LED8, secs: 9, needs: [{ type: 'ldr' }, { type: 'led' }], uses: ['analogRead'],
      env: [[0, { light: 0.85 }], [3000, { light: 0.1 }], [6000, { light: 0.85 }]],
      verify: h => {
        const l = h.led(), why = h.ldrWhy();
        if (why) return why;
        const on = h.lit(l.id), [a, b, c] = [2800, 5800, 8800].map(t => !!h.at(on, t));
        if (!h.ever(l.id)) return h.r.wrote.size && h.r.highs.size === 0 ? "Qorong'ida ham LED yonmadi: chegarani Serial Monitordagi sonlarga qarab tanlang" : h.dark(l);
        if (a && !b) return "Teskari ishlayapti: yorug'da yonadi, qorong'ida o'chadi. Shart belgisini almashtiring";
        if (a) return "Yorug'da ham LED yonib turibdi: chegara juda baland yoki shart noto'g'ri";
        if (!b) return "Qorong'ida LED yonmadi: chegarani tekshiring";
        return c ? "Yana yorug' bo'ldi, LED esa o'chmadi" : null;
      },
    },
  },
  d11: {
    body: `**HC-SR04** masofani tovush bilan o'lchaydi, ko'rshapalak kabi. Bir «ko'zi» biz eshitmaydigan ultratovush chiqaradi, ikkinchisi aks-sadoni kutadi.

| Oyoq | Vazifasi |
| --- | --- |
| VCC, GND | quvvat: 5V va GND |
| TRIG | Arduino'dan «o'lchashni boshla» signali (kirish) |
| ECHO | aks-sado qaytguncha HIGH bo'lib turadi (chiqish) |

## Vaqtdan masofaga

Tovush havoda 1 mikrosekundda taxminan **0,034 sm** yuradi. \`pulseIn(ECHO, HIGH)\` ECHO necha mikrosekund HIGH turganini o'lchaydi. Tovush to'siqqacha *borib, qaytgani* uchun natijani 2 ga bo'lamiz:

**masofa = vaqt × 0,034 / 2**

Masalan, 1000 mikrosekund → 17 sm.

Bloklarda bu hisob bitta blokka yig'ilgan: «masofa, sm». C++ oynasida uning ichida nima borligini ko'rasiz: \`masofaSm\` funksiyasi oldingi nazariy darsdagi bilan bir xil. Aks-sado qaytmasa, u 400 qaytaradi.`,
    guess: {
      q: "Sensor yumshoq pardaga, keyin silliq devorga qaratildi, masofa bir xil. Qaysi holatda o'lchov ishonchsizroq?",
      options: ["Devorda", "Pardada", "Ikkalasida bir xil", "Sensor faqat metallni ko'radi"], answer: 1,
      why: "Yumshoq mato tovushni yutadi va aks-sado kuchsiz qaytadi. Qiya turgan silliq sirt ham yomon: tovush boshqa tomonga qaytib ketadi. Robotlarda shu sababli bir necha o'lchov solishtiriladi.",
    },
    task: "Masofani sekundiga taxminan 5 marta Serial Monitorga yozing. To'siq 20 sm dan yaqin bo'lsa, LED yonsin, aks holda o'chsin.",
    hints: [
      "Sensor ostidagi teshiklardan sim torting: VCC → 5V, GND → − yo'lak, TRIG → 9-pin, ECHO → 10-pin.",
      "loop: masofani yozish, keyin agar masofa < 20 bo'lsa LED HIGH, aks holda LOW, oxirida 200 ms kutish.",
      "Bir marta o'lchab, natijani o'zgaruvchiga saqlang: shunda ekrandagi son bilan shartdagi son bir xil bo'ladi.",
    ],
    extra: "Sensorga yaqinlashayotgan narsaning tezligini hisoblang: ikki o'lchov farqini orasidagi vaqtga bo'ling. Surgichni sekin va tez surib solishtiring.",
    real: "HC-SR04 taxminan 2 sm dan 4 m gacha o'lchaydi. 2 sm dan yaqinda natija noto'g'ri chiqadi. O'lchovlar orasida kamida 60 ms kuting, aks holda oldingi aks-sado xalaqit beradi.",
    desk: {
      parts: ['sonar', 'led', 'resistor'], kit: ['sonar', 'serial'], starter: LED8, secs: 9, needs: [{ type: 'sonar' }, { type: 'led' }], uses: ['pulseIn'],
      env: [[0, { dist: 60 }], [3000, { dist: 12 }], [6000, { dist: 24 }]],
      verify: h => {
        const l = h.led(), why = h.sonarWhy();
        if (why) return why;
        const all = h.numbers(0, 9000);
        if (all.length < 9 * 2) return all.length ? 'Masofa juda kam yozildi: sekundiga taxminan 5 qator kerak' : 'Serial Monitor bo\'sh: masofani yangi qator bilan yozing';
        if (all.length > 9 * 12) return 'Qatorlar juda tez chiqyapti: loop oxirida 200 ms kuting';
        for (const [a, b, d] of [[400, 2900, 60], [3400, 5900, 12], [6400, 8900, 24]]) {
          const x = h.numbers(a, b).find(n => !near(n.v, d, 1.6));
          if (x) return Number.isNaN(x.v) ? `«${x.text}» qatorida son yo'q` : `To'siq ${d} sm da, dastur esa ${x.v} yozdi`;
        }
        const on = h.lit(l.id), [p, q, s] = [2800, 5800, 8800].map(t => !!h.at(on, t));
        if (!h.ever(l.id)) return h.dark(l);
        if (p) return "To'siq 60 sm da, LED esa yonib turibdi";
        if (!q) return "To'siq 12 sm da, LED yonmadi";
        return s ? "To'siq 24 sm ga uzoqlashdi, LED esa o'chmadi: chegara 20 sm" : null;
      },
    },
  },
  d12: {
    body: `Avtomobil orqaga yurganda signal tezlashib boradi: to'siq qancha yaqin bo'lsa, tovushlar orasi shuncha qisqa. Endi shuni yasaymiz.

## Uch va undan ko'p tanlov

Bitta \`if … else\` ikki yo'l beradi. Bizga to'rtta kerak, shuning uchun shartlarni **zanjir** qilamiz:

\`\`\`cpp
if (sm < 10) {
  // juda yaqin
} else if (sm < 20) {
  // yaqin
} else if (sm < 50) {
  // yaqinlashmoqda
} else {
  // uzoq
}
\`\`\`

Tekshiruv yuqoridan pastga boradi va **birinchi rost shartda to'xtaydi**. Shuning uchun ikkinchi qatorda «10 dan katta» deb yozish shart emas: bu yerga faqat 10 va undan kattalar yetib keladi.

## Uzluksiz tovush

\`tone(6, 1000)\` davomiylik berilmasa, \`noTone(6)\` gacha chalib turadi. Demak, to'siq uzoqlashganda uni *o'zingiz* o'chirishingiz kerak.`,
    guess: {
      q: "Shartlar teskari tartibda yozildi: avval sm < 50, keyin sm < 20, oxirida sm < 10. To'siq 5 sm da. Qaysi bo'lim bajariladi?",
      options: ["sm < 10 bo'limi", "sm < 20 bo'limi", "Uchalasi ketma-ket", "sm < 50 bo'limi"], answer: 3,
      why: "5 soni 50 dan ham kichik, birinchi shart rost bo'ldi va qolganlari tekshirilmadi. Zanjirda eng tor shart birinchi turadi.",
    },
    task: "Parktronik: 50 sm dan uzoqda jim; 20–50 sm da sekundiga taxminan 2 marta signal; 10–20 sm da taxminan 5 marta; 10 sm dan yaqinda uzluksiz tovush.",
    hints: [
      "Masofani bir marta o'lchab, o'zgaruvchiga saqlang va to'rtta tarmoqda shuni solishtiring.",
      "Miltillagan signal: 1000 Hz ni 80 ms chalish va kutish. Kutish 500 ms bo'lsa sekundiga 2 marta, 200 ms bo'lsa 5 marta.",
      "10 sm dan yaqin tarmoqda uzluksiz chalish, uzoq tarmoqda esa tovushni to'xtatish kerak. Bloklarda «agar» blokiga aks holda qismidan yana «agar» qo'ying.",
    ],
    extra: "Pog'onalar o'rniga kutish vaqtini masofadan hisoblang: masalan, delay(sm * 10). Qaysi biri haydovchiga qulayroq?",
    real: "Haqiqiy sensorda ba'zan bitta noto'g'ri o'lchov chiqadi va signal «sakraydi». Uch marta o'lchab, o'rtadagi qiymatni olish buni yo'qotadi.",
    desk: {
      parts: ['sonar', 'buzzer'], kit: ['sonar', 'serial', 'buzzer'], secs: 15, needs: [{ type: 'sonar' }, { type: 'buzzer' }], uses: ['pulseIn', 'tone'],
      starter: { parts: [{ id: 's1', type: 'sonar', at: 'j15' }], wires: w(['f15', '5V'], ['f16', 'D9'], ['f17', 'D10'], ['f18', 'b-19'], ['b-1', 'GND1']) },
      env: [[0, { dist: 90 }], [3000, { dist: 35 }], [6000, { dist: 14 }], [9000, { dist: 6 }], [12000, { dist: 90 }]],
      verify: h => {
        const why = h.sonarWhy();
        if (why) return why;
        const all = h.beeps();
        if (!all.length) return 'Buzzer butunlay jim. Uning simlari va dasturdagi pin raqamini tekshiring';
        const inside = (a, b) => all.map(x => [Math.max(a, x.from), Math.min(b, x.to), x.from]).filter(x => x[1] > x[0]), loud = (a, b) => inside(a, b).reduce((n, x) => n + x[1] - x[0], 0) / (b - a);
        const rate = (a, b) => inside(a, b).filter(x => x[2] >= a).length / ((b - a) / 1000), near1 = x => x.toFixed(1).replace('.', ',');
        if (loud(800, 2950) > 0) return "To'siq 90 sm da, signal esa chalinyapti: 50 sm dan uzoqda jim bo'lsin";
        const two = rate(3700, 5950), five = rate(6700, 8950);
        if (loud(3700, 5950) > 0.9) return "To'siq 35 sm da: tovush uzluksiz, orasida pauza kerak";
        if (two < 1.4 || two > 2.7) return `To'siq 35 sm da: sekundiga ${near1(two)} marta signal, taxminan 2 marta kerak`;
        if (loud(6700, 8950) > 0.9) return "To'siq 14 sm da: tovush uzluksiz, orasida pauza kerak";
        if (five < 3.9 || five > 6.6) return `To'siq 14 sm da: sekundiga ${near1(five)} marta signal, taxminan 5 marta kerak`;
        if (loud(9700, 11950) < 0.93) return "To'siq 6 sm da: tovush uzluksiz bo'lishi kerak";
        return loud(12700, 15000) > 0 ? "To'siq uzoqlashdi, tovush esa to'xtamadi: noTone kerak" : null;
      },
    },
  },
  d13: {
    body: `Oddiy motor «ayla» deyilsa aylanaveradi. **Servo** esa «40 gradusga bur» deyilsa, o'sha burchakka borib, *o'sha yerda ushlab turadi*. Ichida motor, tishli g'ildiraklar va burchakni o'lchaydigan potensiometr bor: servo o'z holatini o'zi tekshirib, tuzatib turadi.

## Uch sim

| Sim | Qayerga |
| --- | --- |
| jigarrang (−) | GND |
| qizil (+) | 5V |
| to'q sariq (S) | signal, masalan 3-pin |

## Kutubxona

Servoga murakkab signal kerak, uni **kutubxona** tayyorlaydi — boshqalar yozib qo'ygan tayyor kod:

- \`#include <Servo.h>\` — kutubxonani ulash;
- \`Servo darvoza;\` — servoga nom berish;
- \`darvoza.attach(3);\` — qaysi pinda ekanini aytish (setup ichida);
- \`darvoza.write(90);\` — burchak, 0 dan 180 gacha.

\`write\` servoning yetib borishini **kutmaydi**. SG90 60° ga taxminan 0,1 soniyada buriladi, shuning uchun harakatdan keyin \`delay\` qo'yiladi.`,
    guess: {
      q: "Dasturda ketma-ket: write(0), write(180), write(0). Orasida delay yo'q va bu loop ichida takrorlanadi. Servo nima qiladi?",
      options: ["0 va 180 orasida to'liq borib keladi", "180 da to'xtab qoladi", "Deyarli joyidan qo'zg'almaydi", "Kutubxona o'zi kutib, uchalasini bajaradi"], answer: 2,
      why: "Buyruqlar mikrosekundlarda almashadi, servoga esa 180° uchun 0,3 soniya kerak. U har safar yangi buyruqni oladi va yetib borishga ulgurmaydi.",
    },
    task: "Shlagbaum: boshida 0° (yopiq) tursin. Tugma bosilganda 90° ga ko'tarilsin, 3 soniya ochiq tursin va yana yopilsin.",
    hints: [
      "Servo: − oyog'i GND, + oyog'i 5V, S — 3-pin. Tugma: 2-pin va GND, INPUT_PULLUP bilan.",
      "setup: servoni ulash, burchagini 0 qilish, 2-pin rejimi. attach dan keyin servo o'zi 90° ga intiladi, shuning uchun 0 ni darhol yozing.",
      "loop: agar tugma LOW bo'lsa → 90°, 3000 ms kutish, 0°.",
    ],
    extra: "Shlagbaum birdan emas, silkinmasdan ko'tarilsin: burchakni 0 dan 90 gacha 1 gradusdan oshirib, har qadamda 15 ms kuting.",
    real: "Servo og'ir narsani ko'targanda ko'p tok oladi va Arduino o'chib-yonishi mumkin. Bunda servoga alohida 5V manba beriladi, GND lar esa birlashtiriladi.",
    desk: {
      parts: ['servo', 'button'], kit: ['servo'], secs: 12, needs: [{ type: 'servo' }, { type: 'button' }], uses: ['servo.write', 'digitalRead'],
      presses: [[1200, 1500], [6500, 6700]],
      verify: h => {
        const why = h.servoWhy();
        if (why) return why;
        const a = t => Math.round(h.angleAt(t)), is = (t, want) => near(a(t), want, 4);
        if (!is(1150, 0)) return `Tugma bosilmagan, shlagbaum esa ${a(1150)}° da: boshida 0° bo'lishi kerak`;
        for (const [p] of h.desk.presses) {
          if (!is(p + 500, 90)) return a(p + 500) < 5 ? 'Tugma bosildi, shlagbaum qimirlamadi' : `Tugma bosilgach shlagbaum ${a(p + 500)}° da: 90° kerak`;
          if (!is(p + 2700, 90)) return `Shlagbaum erta yopildi: ${sec(2700)}dan keyin ${a(p + 2700)}° da, 3 soniya ochiq turishi kerak`;
          if (!is(p + 4300, 0)) return a(p + 4300) > 85 ? 'Shlagbaum 3 soniyadan keyin yopilmadi' : `Yopiq holat 0° bo'lishi kerak, shlagbaum ${a(p + 4300)}° da`;
        }
        return null;
      },
    },
  },
  d14: {
    body: `Motorga yuzlab milliamper kerak, Arduino pini esa 40 mA dan ortig'ini ko'tara olmaydi. Orada **L298N drayveri** turadi: pinlar faqat *buyruq* beradi, kuch esa batareyadan keladi.

## Har motorga uch sim

| IN1 | IN2 | Chap motor |
| --- | --- | --- |
| HIGH | LOW | oldinga |
| LOW | HIGH | orqaga |
| LOW | LOW | to'xtaydi |

Tezlikni **ENA** belgilaydi: unga PWM beriladi (0–255). O'ng motorda xuddi shu ish IN3, IN4 va ENB ga tushadi.

\`tank(chap, ong)\` funksiyasi uchala simni birga boshqaradi: \`tank(180, 180)\` oldinga, \`tank(-180, -180)\` orqaga, \`tank(0, 0)\` to'xtash. Bloklarda bu — «motorlar» bloki.

| Oyoq | ENA | IN1 | IN2 | IN3 | IN4 | ENB |
| --- | --- | --- | --- | --- | --- | --- |
| Pin | 5 | 7 | 8 | 11 | 12 | 6 |

## Umumiy GND

Batareya va Arduino — ikki alohida manba. Drayver «HIGH» ni GND ga nisbatan o'lchaydi, shuning uchun ularning GND lari **birlashtirilishi shart**.

Stolda drayver, batareya va ikki g'ildirak bitta modul qilib yig'ilgan, boshqaruv simlari esa breadboard'ga chiqarilgan.`,
    guess: {
      q: "analogWrite(ENA, 40) berildi: tezlikning 16 foizi. Robot nima qiladi?",
      options: ["Juda sekin yuradi", "Joyidan qo'zg'almaydi", "To'liq tezlikda yuradi", "Orqaga yuradi"], answer: 1,
      why: "Motor avval ishqalanishni yengishi kerak. Kuchi yetmasa, u faqat g'ing'illaydi. Ko'p kichik robotlarda harakat taxminan 60–80 dan boshlanadi, bu stolda ham 60 atrofida.",
    },
    task: "Chap motor simlarini va GND ni ulang. Robot 2 soniya oldinga yursin, 1 soniya to'xtasin, 2 soniya orqaga yursin, 1 soniya to'xtasin va takrorlansin.",
    hints: [
      "O'ng motor (IN3, IN4, ENB) ulangan. Qolgani: ENA → 5, IN1 → 7, IN2 → 8 va drayverning GND oyog'i → − yo'lak.",
      "loop da 8 ta blok bo'ladi: motorlar, kutish, motorlar 0 va 0, kutish va hokazo.",
      "Orqaga yurish uchun ikkala qiymat ham manfiy: −180 va −180.",
    ],
    extra: "Robot kvadrat chizsin: oldinga yurish va joyida 90° burilish (chap va o'ng motor qarama-qarshi). Burilish vaqtini tajriba bilan toping.",
    real: "Haqiqiy ikki motor hech qachon mutlaqo bir xil emas, robot biroz yonga tortadi. Kuchliroq tomonning PWM qiymatini 5–15 ga kamaytirib to'g'rilanadi.",
    desk: {
      parts: ['l298'], kit: ['l298'], secs: 14, needs: [{ type: 'l298' }],
      starter: { parts: [{ id: 'm1', type: 'l298', at: 'j5' }], wires: w(['f8', 'D11'], ['f9', 'D12'], ['f10', 'D6'], ['b-1', 'GND1']) },
      world: { w: 160, h: 70, start: [35, 35, 0] },
      verify: h => {
        const why = h.driverWhy(), s = h.segs(h.move);
        if (why) return why;
        if (s.every(x => x.v === '0,0')) return "Motorlar qo'zg'almadi: tezlik 60 dan katta bo'lsin (masalan, 180)";
        const wrong = cycle(s, [['1,1', 2000], ['0,0', 1000], ['-1,-1', 2000], ['0,0', 1000]], v => ({ '1,1': 'oldinga yurish', '0,0': "to'xtash", '-1,-1': 'orqaga yurish' }[v] || 'burilish'));
        return wrong || (h.r.world.crash != null ? `Robot ${sec(h.r.world.crash / 1000)} o'tganda devorga urildi: tezlikni kamaytiring` : null);
      },
    },
  },
  d15: {
    body: `Endi robot *o'zi* qaror qiladi. Sensor oldida, motorlar ostida, orada — dastur:

**o'lchash → qaror → harakat → yana o'lchash**

Bu **boshqaruv sikli**. Chang yutgich robot ham, haydovchisiz mashina ham shu halqada ishlaydi, faqat sensorlari ko'proq.

## Algoritm

1. Masofani o'lcha.
2. Yo'l ochiq bo'lsa, oldinga yur.
3. To'siq yaqin bo'lsa, buril va yana 1-qadamga qayt.

## Ikki muhim son

**Chegara** — qancha yaqinda burilish kerak. Kichik bo'lsa, robot ulgurmaydi: 180 tezlikda u sekundiga taxminan 28 sm yuradi. Katta bo'lsa, tor joyda aylanaveradi.

**Tekshirish tezligi** — loop ichida uzun \`delay\` bo'lsa, robot shu vaqt davomida *ko'r* yuradi. 1 soniyalik kutish — 28 sm ko'r yo'l.

Sensor faqat oldinga, tor burchak ostida qaraydi. Yondagi to'siqni u ko'rmaydi, shuning uchun burilishni biroz ortig'i bilan qilgan ma'qul.`,
    guess: {
      q: "Robot 180 tezlikda yuradi, chegara 15 sm. loop oxirida delay(1000) bor. Robot devorga to'g'ri kelyapti. Nima bo'ladi?",
      options: ["Urilishi mumkin", "Doim 15 sm da to'xtaydi", "Sensor delay vaqtida ham kuzatib turadi", "delay motorlarni ham to'xtatadi"], answer: 0,
      why: "delay vaqtida motorlar ishlayveradi, dastur esa o'lchamaydi. Robot 1 soniyada 28 sm yuradi va 15 sm lik chegaradan o'lchovsiz o'tib ketadi.",
    },
    task: "Robot 30 soniya davomida hech narsaga urilmasdan yursin va kamida 150 sm yo'l bossin. Tekshiruv uni uch xil joydan boshlab sinaydi.",
    hints: [
      "Sxema tayyor: motorlar 5–8, 11, 12-pinlarda, TRIG 9, ECHO 10. Faqat dastur kerak.",
      "loop: agar masofa < 25 bo'lsa, joyida burilish (170 va −170) va 300 ms kutish, aks holda oldinga (170 va 170).",
      "Burchakka tiqilib qolsa, burilishdan oldin qisqa vaqt orqaga yuring. loop oxirida 30–50 ms dan ko'p kutmang.",
    ],
    extra: "Har safar bir tomonga burilish o'rniga random(2) bilan tasodifiy tomon tanlang. Robot maydonchaning ko'proq joyini aylanib chiqadimi?",
    real: "Robotni avval g'ildiraklari yerga tegmaydigan qilib ko'tarib sinang: motorlar to'g'ri tomonga aylanyaptimi, qo'lingizni sensor oldiga qo'ysangiz burilyaptimi?",
    desk: {
      parts: ['l298', 'sonar'], kit: ['l298', 'sonar', 'serial'], starter: ROBOT, secs: 30, needs: [{ type: 'l298' }, { type: 'sonar' }], uses: ['pulseIn'],
      world: { w: 200, h: 140, start: [30, 30, 0], blocks: [[90, 55, 28, 28], [150, 0, 14, 40]] },
      starts: [[30, 30, 0], [170, 110, 200], [60, 115, 300]],
      verify: h => h.driverWhy() || h.sonarWhy() || drove(h, 30000, 150),
    },
  },
  d16: {
    body: `Yakuniy loyihada yangi buyruq yo'q: o'rganganlaringizni bitta mashinaga birlashtirasiz.

## Qanday mashina

**Qo'riqchi robot.** Yoqilganda joyida turadi. Tugma bosilgach yo'lga chiqadi, to'siqni ko'rsa signal berib buriladi va davom etadi.

## Muhandisning ish tartibi

1. **Talablar.** Vazifani tekshirsa bo'ladigan bandlarga bo'ling: «tugmagacha turadi», «urilmaydi», «burilishdan oldin signal beradi».
2. **Pinlar jadvali.** Motorlar 5, 6, 7, 8, 11, 12; sensor 9 va 10. Tugma va buzzerga bo'sh pin tanlang: masalan, 2 va 4.
3. **Qismlab yig'ish.** Avval faqat tugma, u ishlagach motor, keyin sensor, oxirida signal. Hammasini birdan yozsangiz, xato qayerdaligini topish qiyin.
4. **Sinov.** Har bandni alohida tekshiring va natijasini yozib boring.

## Tugmani kutish

Dastur bosilishni kutib turishi uchun bo'sh takrorlash yetadi. U setup oxirida tursa, bir marta bajariladi:

\`\`\`cpp
while (digitalRead(2) == HIGH) {
  delay(10);
}
\`\`\``,
    guess: {
      q: "Yig'ilgan robot umuman qimirlamayapti. Qaysi birinchi tekshiruv eng ko'p ma'lumot beradi?",
      options: ["Dasturni boshidan yozish", "Hamma simlarni qayta tortish", "Serial Monitorga tugma va masofa qiymatlarini yozib ko'rish", "Motor tezligini 255 qilish"], answer: 2,
      why: "Bitta o'lchov muammoni ikkiga bo'ladi. Qiymatlar to'g'ri bo'lsa, xato motor qismida, noto'g'ri bo'lsa, tugma yoki sensorda. Qolgan uch yo'l taxminga asoslangan.",
    },
    task: "Qo'riqchi robotni yig'ing: tugma bosilguncha tursin; bosilgach 30 soniya urilmasdan yurib, kamida 150 sm bossin; to'siq oldida burilishdan oldin buzzer signal bersin. Yo'l ochiqligida signal chalinmasin.",
    hints: [
      "Tugma: 2-pin va − yo'lak. Buzzer: + oyog'i 4-pin, − oyog'i − yo'lak. Buzzer dasturda ham 4-pinda bo'lsin.",
      "setup: 2-pin INPUT_PULLUP, keyin «gacha takrorlash» bloki: sharti «2-pin qiymati = LOW», ichida 10 ms kutish. Tugma bosilgach loop boshlanadi.",
      "loop — oldingi darsdagi algoritm. To'siq tarmog'ining boshiga bitta blok qo'shing: 4-pinda 1000 Hz ni 150 ms chalish.",
    ],
    extra: "Tugma ikkinchi marta bosilganda robot to'xtasin. Buning uchun «yuryapti» degan o'zgaruvchi kerak bo'ladi. Keyin robotingiz haqida 5 gap yozing: nima qiladi, qaysi sinovda xato chiqdi, uni qanday tuzatdingiz.",
    real: "Haqiqiy robotda shu tartibda yig'ing: shassi va motorlar, drayver va batareya, umumiy GND, sensor, tugma va buzzer. Har bosqichda kichik sinov dasturini ishga tushiring.",
    desk: {
      parts: ['l298', 'sonar', 'button', 'buzzer', 'led', 'resistor'], kit: ['l298', 'sonar', 'serial', 'buzzer', 'servo', 'pwm'], starter: ROBOT, secs: 32,
      needs: [{ type: 'l298' }, { type: 'sonar' }, { type: 'button' }, { type: 'buzzer' }], uses: ['pulseIn', 'digitalRead', 'tone'], presses: [[2000, 2300]],
      world: { w: 220, h: 150, start: [30, 120, 0], blocks: [[95, 0, 16, 55], [60, 85, 30, 14], [150, 90, 26, 26]] },
      starts: [[30, 120, 0], [190, 30, 180], [30, 40, 90]],
      verify: h => {
        const track = h.r.world.track, at = t => track.findLast(p => p.t <= t * 1000) || track[0], a = at(100), b = at(1900);
        const why = h.driverWhy();
        if (why) return why;
        if (Math.hypot(a.x - b.x, a.y - b.y) > 0.5) return 'Robot tugma bosilmasdan yurib ketdi';
        const bad = h.sonarWhy() || (h.r.world.dist < 5 ? "Tugma bosildi, robot esa joyidan qo'zg'almadi" : drove(h, 32000, 150));
        if (bad) return bad;
        const beeps = h.beeps();
        if (!beeps.length) return "Robot to'g'ri yurdi, lekin buzzer signal bermadi";
        const early = beeps.find(x => x.from < 2000 || at(x.from).d > 60);
        return early ? (early.from < 2000 ? 'Tugma bosilmasdan signal chalindi' : `Yo'l ochiq (${Math.round(at(early.from).d)} sm), signal esa chalindi`) : null;
      },
    },
  },
};
