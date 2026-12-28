// NeuronAI (neuronai.uz) orqali javob olish: OpenAI ko'rinishidagi chat oqimi
export const defaultModel = 'gemma-4-26b-a4b';
export const unit = 'som';                      // hisob so'mda yuritiladi (limits.js)
// 1 million token narxi, so'm: [kirish, chiqish]. neuronai.uz/uz/pricing, 2026-yil dekabr
export const maxPrice = () => [1500, 6000];

const base = () => process.env.NEURONAI_BASE_URL || 'https://my.neuronai.uz/api/v1';
const wait = () => Number(process.env.NEURONAI_WAIT_MS) || 15000;
// Hisobda bir vaqtda 4 ta so'rovga ruxsat bor: navbat bo'shashini biroz kutamiz
const PAUSES = [700, 1500, 3000];

async function call(body) {
  for (let n = 0; ; n++) {
    const stop = new AbortController();
    const start = setTimeout(() => stop.abort(), wait());      // javob boshlanishi uchun
    const total = setTimeout(() => stop.abort(), 45000);       // butun javob uchun
    let error;
    try {
      const res = await fetch(`${base()}/chat/completions`, {
        method: 'POST', body, signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.NEURONAI_API_KEY}` },
      });
      if (res.ok) return { res, done: () => clearTimeout(total), halt: () => { clearTimeout(total); stop.abort(); } };
      const code = await res.json().then(x => x.error?.code, () => null);
      error = new Error(`neuronai ${res.status} ${code}`);
      error.status = `${res.status} ${code || ''}`.trim();
      // 402 — balans yoki kalit limiti tugagan
      error.rejected = res.status === 402 ? 'budget' : res.status === 429 || res.status >= 500 ? 'busy' : 'down';
      if (code === 'concurrency_limit_exceeded' && n < PAUSES.length) error.again = true;
    } catch {
      error = Object.assign(new Error('neuronai timeout'), { rejected: 'busy' });
    } finally {
      clearTimeout(start);
    }
    clearTimeout(total);
    if (!error.again) throw error;
    await new Promise(done => setTimeout(done, PAUSES[n]));
  }
}

// Kichik model ba'zan bir gapga tushib qoladi: oxirgi 50 belgi so'nggi matnda 5 marta uchrasa, javob to'xtatiladi
const LAP = 50;
export const looped = text => {
  if (text.length < 600) return false;
  const last = text.slice(-1500), end = last.slice(-LAP);
  return end.trim().length > 20 && last.split(end).length > 5;
};

export async function run({ system, messages, schema }, { model, maxTokens, onText }) {
  const { res, done, halt } = await call(JSON.stringify({
    model, max_tokens: Math.min(maxTokens, 2000), temperature: 0.2, stream: true,
    messages: [{ role: 'system', content: system.join('\n\n') }, ...messages],
    // response_format bu xizmatda ishlamaydi: JSON kerak bo'lsa, majburiy funksiya chaqiruvi so'raladi
    ...(schema && { tools: [{ type: 'function', function: { name: 'reply', description: 'Sends the reply to the learner.', parameters: schema, strict: true } }], tool_choice: { type: 'function', function: { name: 'reply' } } }),
  }));
  let usage = {};
  let stop = null;
  let buf = '';
  let whole = '';
  const line = l => {
    if (!l.startsWith('data:') || l.includes('[DONE]')) return;
    const m = JSON.parse(l.slice(5));
    if (m.error) throw new Error(`neuronai stream ${m.error.code}`);
    const c = m.choices?.[0];
    const text = schema ? (c?.delta?.tool_calls || []).map(x => x.function?.arguments || '').join('') : c?.delta?.content;
    if (text) { whole += text; onText(text); }
    if (c?.finish_reason) stop = c.finish_reason;
    if (m.usage) usage = m.usage;
  };
  const decoder = new TextDecoder();
  for await (const chunk of res.body) {
    buf += decoder.decode(chunk, { stream: true });
    const lines = buf.split(/\r?\n/);
    buf = lines.pop();
    lines.forEach(line);
    if (looped(whole)) { stop = 'loop'; break; }
  }
  if (stop === 'loop') {
    halt();   // sarf soni kelmaydi: kamida 2 belgi bir token deb hisoblanadi
    const [i, o] = maxPrice(), out = Math.ceil(whole.length / 2), size = Math.ceil(JSON.stringify([system, messages, schema]).length / 2);
    return { end: 'loop', cost: i * size + o * out, log: { model, stop, out } };
  }
  done();
  line(buf);
  if (!stop) throw new Error('neuronai stream cut');
  const [i, o] = maxPrice();
  return {
    end: stop === 'stop' || stop === 'tool_calls' ? 'ok' : stop === 'length' ? 'cut' : 'refused',
    cost: i * (usage.prompt_tokens || 0) + o * (usage.completion_tokens || 0),
    log: { model, stop, in: usage.prompt_tokens, out: usage.completion_tokens },
  };
}
