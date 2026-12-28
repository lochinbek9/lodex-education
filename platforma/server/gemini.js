// Gemini (Google) orqali javob olish: generateContent REST oqimi
// 3.5-flash-lite tanlangan sabab (2026-yil 27-dekabr sinovi): 3.6-flash "bo'l..." so'zlarini buzib yozdi, 3.8-flash esa band edi
export const defaultModel = 'gemini-3.5-flash-lite';
// 1 million token narxi, $: [kirish, chiqish]. 2027-yil 1-yanvardan amal qiladigan narxlar; bepul tarifda haqiqiy narx 0
const PRICES = {
  'gemini-3.8-flash': [1.5, 7.5], 'gemini-3.6-flash': [1.5, 7.5],
  'gemini-3.5-flash-lite': [0.3, 2.5], 'gemini-3.1-flash-lite': [0.25, 1.5],
};
const priceOf = model => PRICES[model] || [10, 50];   // ro'yxatda yo'q model qimmat deb hisoblanadi

const base = () => process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com';
const BLOCKED = new Set(['SAFETY', 'RECITATION', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII', 'LANGUAGE']);

// Google modeli band bo'lsa (503) yoki javobni boshlamasa, keyingisi sinaladi
const BACKUP = ['gemini-3.5-flash-lite', 'gemini-3.6-flash'];
export const maxPrice = model => [0, 1].map(i => Math.max(...[model, ...BACKUP].map(m => priceOf(m)[i])));
const wait = () => Number(process.env.GEMINI_WAIT_MS) || 8000;

async function call(first, body) {
  let error;
  for (const model of [first, ...BACKUP.filter(m => m !== first)]) {
    const stop = new AbortController();
    const start = setTimeout(() => stop.abort(), wait());      // javob boshlanishi uchun
    const total = setTimeout(() => stop.abort(), 45000);       // butun javob uchun
    try {
      const res = await fetch(`${base()}/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
        method: 'POST', body, signal: stop.signal,
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GOOGLE_GEMINI_KEY },
      });
      if (res.ok) return { res, model, done: () => clearTimeout(total) };
      const text = await res.text();
      error = new Error(`gemini ${res.status}`);
      error.status = res.status;
      // Bepul tarifning kunlik limiti bir daqiqada ochilmaydi, shuning uchun alohida xabar
      if (res.status === 429) error.quota = text.match(/"quotaId":\s*"([^"]+)"/)?.[1];
      error.rejected = res.status === 429 && /PerDay/i.test(text) ? 'budget' : res.status === 429 || res.status >= 500 ? 'busy' : 'down';
    } catch {
      error = Object.assign(new Error('gemini timeout'), { rejected: 'busy' });
    } finally {
      clearTimeout(start);
    }
    clearTimeout(total);
    if (error.rejected === 'down') break;   // kalit yoki so'rov xato: boshqa model yordam bermaydi
    console.error('ai:', model, error.status || 'timeout', error.quota || '');
  }
  throw error;
}

export async function run({ system, messages, schema }, { model: first, maxTokens, onText }) {
  const { res, model, done } = await call(first, JSON.stringify({
    systemInstruction: { parts: system.map(text => ({ text })) },
    contents: messages.map(m => ({ role: 'user', parts: [{ text: m.content }] })),
    generationConfig: { maxOutputTokens: maxTokens, thinkingConfig: { thinkingLevel: 'low' }, ...(schema && { responseMimeType: 'application/json', responseJsonSchema: schema }) },
  }));
  let usage = {};
  let stop = null;
  let buf = '';
  const line = l => {
    if (!l.startsWith('data:')) return;
    const m = JSON.parse(l.slice(5));
    if (m.error) throw new Error(`gemini stream ${m.error.code}`);
    const c = m.candidates?.[0];
    for (const p of c?.content?.parts || []) if (p.text && !p.thought) onText(p.text);
    if (m.promptFeedback?.blockReason) stop = 'SAFETY';
    if (c?.finishReason) stop = c.finishReason;
    if (m.usageMetadata) usage = m.usageMetadata;
  };
  const decoder = new TextDecoder();
  for await (const chunk of res.body) {
    buf += decoder.decode(chunk, { stream: true });
    const lines = buf.split(/\r?\n/);
    buf = lines.pop();
    lines.forEach(line);
  }
  done();
  line(buf);
  if (!stop) throw new Error('gemini stream cut');
  const [i, o] = priceOf(model);
  const out = (usage.candidatesTokenCount || 0) + (usage.thoughtsTokenCount || 0);
  return {
    end: stop === 'STOP' ? 'ok' : stop === 'MAX_TOKENS' ? 'cut' : BLOCKED.has(stop) ? 'refused' : 'down',
    cost: i * (usage.promptTokenCount || 0) + o * out,
    log: { model, stop, in: usage.promptTokenCount, cached: usage.cachedContentTokenCount, out, thoughts: usage.thoughtsTokenCount },
  };
}
