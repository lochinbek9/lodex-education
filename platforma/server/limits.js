// AI yordamchi limitlari: kunlik savollar soni va oylik xarajat (dollar yoki so'mning milliondan biri).
// Redis (Upstash REST) ulangan bo'lsa, hisob aniq. Ulanmagan bo'lsa, u funksiya xotirasida turadi:
// Vercel funksiyani qayta ishga tushirsa yoki nusxasini ko'paytirsa, noldan boshlanadi. Shuning uchun Redis'siz
// faqat NeuronAI ishlaydi: uning kalitiga sarf chegarasi qo'yiladi va pulni o'sha himoya qiladi.
import { createHash } from 'node:crypto';

const DAY = 86400;
const memory = new Map();

const store = () => {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
};

export const limitsReady = provider => !!store() || !process.env.VERCEL || provider === 'neuron';

const num = (name, fallback) => {
  const v = Number(process.env[name]);
  return process.env[name] && Number.isFinite(v) && v >= 0 ? v : fallback;
};
export const settings = () => ({
  user: num('AI_DAILY_PER_USER', 20),
  ip: num('AI_DAILY_PER_IP', 100),       // bitta sinf yoki ofis bitta IP'dan chiqishi mumkin
  all: num('AI_DAILY_TOTAL', 300),
  budget: { usd: Math.round(num('AI_MONTHLY_USD', 20) * 1e6), som: Math.round(num('AI_MONTHLY_SOM', 50000) * 1e6) },
});

// [[kalit, qo'shiladigan son, muddat], ...] -> yangi qiymatlar
async function add(rows) {
  const s = store();
  if (!s) {
    return rows.map(([key, by]) => { memory.set(key, (memory.get(key) || 0) + by); return memory.get(key); });
  }
  const res = await fetch(`${s.url.replace(/\/$/, '')}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${s.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(rows.flatMap(([key, by, ttl]) => [['INCRBY', key, by], ['EXPIRE', key, ttl]])),
    signal: AbortSignal.timeout(5000),
  });
  const data = await res.json();
  if (!res.ok || !Array.isArray(data) || data.some(x => x.error)) throw new Error(`limits store: ${res.status}`);
  return rows.map((_, i) => Number(data[i * 2].result));
}

// IP va brauzer raqami ochiq saqlanmaydi: har kuni o'zgaradigan xesh
const hash = (day, v) => createHash('sha256').update(`${day}:${process.env.NEURONAI_API_KEY || process.env.GOOGLE_GEMINI_KEY || process.env.ANTHROPIC_API_KEY}:${v}`).digest('hex').slice(0, 24);

// Savoldan oldin eng katta ehtimoliy narx band qilinadi, javobdan keyin settle() uni haqiqiysiga tenglaydi.
// Funksiya yarmida uzilsa, band qilingan summa qoladi: xato faqat tejamkor tomonga bo'ladi.
export async function reserve({ user, ip, cost, unit = 'usd' }) {
  const now = new Date().toISOString();
  const day = now.slice(0, 10);
  const cfg = settings();
  const counts = [
    [`ai:u:${day}:${hash(day, user)}`, 1, 2 * DAY],
    [`ai:ip:${day}:${hash(day, ip)}`, 1, 2 * DAY],
    [`ai:all:${day}`, 1, 2 * DAY],
  ];
  const money = `ai:${unit}:${now.slice(0, 7)}`;
  const [u, i, a, m] = await add([...counts, [money, cost, 40 * DAY]]);
  const undo = () => add([...counts.map(([k, , t]) => [k, -1, t]), [money, -cost, 40 * DAY]]);
  const denied = u > cfg.user || i > cfg.ip ? 'limit' : a > cfg.all || m > cfg.budget[unit] ? 'budget' : null;
  if (denied) { await undo(); return { denied }; }
  return { undo, settle: real => add([[money, Math.round(real) - cost, 40 * DAY]]) };
}
