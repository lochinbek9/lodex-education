// Word darslaridagi ustoz gaplarini NeuronAI orqali audio qiladi. Pul ketadi: avval --hisob bilan hajmini ko'ring.
// node --env-file=.env.local scripts/ovoz.mjs w1-1 --ovoz=dilnoza,akmal [--hisob]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { WORD_LESSONS } from '../src/data/ofis/darslar.js';
import { NAMES } from '../src/lessons/word/ribbon.js';
import { keyOf } from '../src/lessons/word/ovoz.js';
import uz from '../src/i18n/uz.js';

const args = process.argv.slice(2), dry = args.includes('--hisob');
// --qayta=Ctrl,Tab — shu so'zlar bor gaplar audiosi bo'lsa ham qayta yaratiladi
const redo = (args.find(a => a.startsWith('--qayta='))?.slice(8) || '').split(',').filter(Boolean);
const ids = args.filter(a => !a.startsWith('--'));
const voices = (args.find(a => a.startsWith('--ovoz='))?.slice(7) || 'dilnoza').split(',');
const root = new URL('../', import.meta.url), file = p => new URL(p, root);
const plain = s => s.replace(/[*`]/g, '').replace(/\{(\w+)\}/g, (_, id) => NAMES[id]?.ru ?? id);
// Ko'rsatish paytidagi gaplar («...ni bosaman») brauzerda yig'ilgan
const SAID = JSON.parse(readFileSync(file('scripts/ovoz-gaplar.json'), 'utf8'));
// Ekrandagi yozuv emas, uning o'qilishi
// Kvadrat qavsni xizmat hissiyot belgisi deb tushunadi ([laughter]), shuning uchun u olib tashlanadi
export const aloud = s => s.replace(/[[\]]/g, '').replace(/№ (?=\d)/g, '').replace(/№/g, 'raqam').replace(/F\.I\.Sh\./g, 'familiya, ism, sharif').replace(/M[Cc][Hh]J/g, 'em-che-ha-je')
  .replace(/https:\/\//g, 'https').replace(/@/g, ' et ').replace(/(\w)\.(?=(?:example|com|png|docx)\b)/g, '$1 nuqta ').replace(/(^|\s)\.docx/g, '$1docx')
  // Tugma nomlari o'zbekcha eshitilishi bo'yicha yoziladi
  .replace(/⌘\s*\+?\s*A/g, 'Command + A').replace(/\b(Ctrl|Command) (?:\+|va) ([A-Z])(?= bosiladi)/g, '$1 va $2 harfi').replace(/\bA ni bos/g, 'A harfini bos').replace(/\b(Ctrl|Tab|Enter) ni bos/g, '$1 tugmasini bos').replace(/\bEnter bos(?=ib|ing)/g, 'Enter tugmasini bos').replace(/↘ /g, 'kichik ')
  .replace(/Ctrl\s*\+?\s*/g, 'kontrol ').replace(/Command\s*\+?\s*/g, 'komand ').replace(/Shift\s*\+\s*Tab/g, 'shift va tab').replace(/\bTab\b/g, 'tab').replace(/\bEnter\b/g, 'enter').replace(/Mac'da/g, 'Mak kompyuterida').replace(/\bOK\b/g, 'okey').replace(/→/g, ', keyin').replace(/[«»"]/g, '').replace(/…/g, '').replace(/[A-Z][A-Z']{2,}/g, x => (/[AEIOU]/.test(x) ? x.toLowerCase() : x)).replace(/\s+,/g, ',').replace(/\s+/g, ' ').trim();

// Belgilash haqidagi gaplar hamma darsda bir xil
const texts = new Set([uz.word.yourTurn, ...['select', 'all', 'cursor', 'cells', 'pic'].map(k => uz.word[`${k}First`]), uz.word.do.howDrag, uz.word.do.howAll]);
for (const id of ids) {
  const l = WORD_LESSONS[id];
  if (l?.exam) throw new Error(`imtihonda ustoz gapirmaydi: ${id}`);
  if (!l || !SAID[id]) throw new Error(`dars yoki uning gaplari yo'q: ${id}`);
  for (const s of l.guided.steps) { texts.add(plain(s.say)); texts.add(plain(s.why)); }
  texts.add(plain(l.solo.say));
  SAID[id].forEach(x => texts.add(x));
}
const jobs = voices.flatMap(v => [...texts].map(x => ({ v, x, to: file(`public/ovoz/word/${v}/${keyOf(x)}.mp3`) }))).filter(j => !existsSync(j.to) || redo.some(r => j.x.includes(r)));
console.log(`${texts.size} gap, ${voices.length} ovoz; yangi: ${jobs.length} fayl, ${jobs.reduce((n, j) => n + aloud(j.x).length, 0)} belgi`);
if (dry && redo.length) jobs.forEach(j => console.log('-', aloud(j.x)));
if (!dry) {
  const key = process.env.NEURONAI_API_KEY;
  if (!key) { console.error("NEURONAI_API_KEY topilmadi (.env.local)"); process.exit(1); }
  let cost = 0, balance;
  voices.forEach(v => mkdirSync(file(`public/ovoz/word/${v}/`), { recursive: true }));
  const one = async j => {
    for (let n = 0; ; n++) {
      const r = await fetch('https://my.neuronai.uz/api/v1/tts/synthesize', {
        method: 'POST', signal: AbortSignal.timeout(60000),
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: aloud(j.x), voice_id: j.v, language: 'uz', format: 'mp3', quality: 'high' }),
      });
      if (r.status === 429 && n < 5) { await new Promise(ok => setTimeout(ok, (Number(r.headers.get('retry-after')) || 5) * 1000)); continue; }
      if (!r.ok) { const e = await r.json().catch(() => ({})); throw new Error(`${r.status} ${e.error?.code || ''} ${e.error?.message || ''}`); }
      if (!/^audio\//.test(r.headers.get('content-type') || '')) throw new Error('audio kelmadi');
      writeFileSync(j.to, Buffer.from(await r.arrayBuffer()));
      cost += Number(r.headers.get('x-cost')) || 0; balance = r.headers.get('x-balance');
      return;
    }
  };
  let fail = null;
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length && !fail) { const j = jobs.shift(); try { await one(j); } catch (e) { fail = e; } } }));
  console.log(`sarflandi: ${cost}, qoldi: ${balance ?? '-'}`);
  if (fail) { console.error('XATO:', fail.message); process.exitCode = 1; }
  // Ro'yxatga faqat hamma ovozda bor gaplar kiradi
  const at = file('src/data/ofis/ovoz.json'), old = JSON.parse(readFileSync(at, 'utf8'));
  const all = [...new Set([...old.keys, ...[...texts].map(keyOf)])].filter(k => voices.every(v => existsSync(file(`public/ovoz/word/${v}/${k}.mp3`)))).sort();
  writeFileSync(at, `${JSON.stringify({ voices, keys: all })}\n`);
}
