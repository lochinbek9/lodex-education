// Claude (Anthropic) orqali javob olish
import Anthropic from '@anthropic-ai/sdk';

export const defaultModel = 'claude-opus-5-6';
// 1 million token narxi, $: [kirish, chiqish] (2026-yil dekabr)
const PRICES = {
  'claude-opus-5-6': [4, 20], 'claude-opus-5-5': [4, 20], 'claude-opus-4-8': [5, 25],
  'claude-sonnet-5-6': [2, 10], 'claude-sonnet-5-5': [2, 10], 'claude-sonnet-5': [2, 10],
  'claude-haiku-5-5': [0.1, 0.5],
};
const priceOf = model => PRICES[model] || [10, 50];   // ro'yxatda yo'q model qimmat deb hisoblanadi

// Eng katta ehtimoliy narx uchun: keshga yozish 1.25 baravar, zaxira model (Opus 4.8) qimmatroq
export const maxPrice = model => {
  const p = priceOf(model).map((v, i) => (model.includes('opus') ? Math.max(v, PRICES['claude-opus-4-8'][i]) : v));
  return [1.25 * p[0], p[1]];
};

function costOf(usage, name) {
  const runs = usage?.iterations?.length ? usage.iterations : [{ ...usage, model: name }];
  return runs.reduce((sum, u) => {
    const [i, o] = priceOf(u.model || name);
    return sum + i * ((u.input_tokens || 0) + 1.25 * (u.cache_creation_input_tokens || 0) + 0.1 * (u.cache_read_input_tokens || 0)) + o * (u.output_tokens || 0);
  }, 0);
}

export async function run({ system, messages, schema }, { model, maxTokens, onText }) {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 50000 });
  const params = {
    model, max_tokens: maxTokens, messages,
    output_config: { effort: 'low', ...(schema && { format: { type: 'json_schema', schema } }) },
    // Bir darsda ketma-ket so'ralgan savollar uchun qoida va dars matni keshlanadi
    system: system.map((text, i) => ({ type: 'text', text, ...(i === system.length - 1 && { cache_control: { type: 'ephemeral' } }) })),
  };
  // Himoya filtri xato ishlab, savolni rad etsa, server uni boshqa modelda qayta bajaradi (Haiku'da bunday imkon yo'q)
  if (!model.includes('haiku')) Object.assign(params, { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
  try {
    const stream = client.beta.messages.stream(params);
    for await (const ev of stream) if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') onText(ev.delta.text);
    const msg = await stream.finalMessage();
    return {
      end: { end_turn: 'ok', max_tokens: 'cut', refusal: 'refused' }[msg.stop_reason] || 'down', cost: costOf(msg.usage, msg.model),
      log: { model: msg.model, stop: msg.stop_reason, in: msg.usage.input_tokens, cached: msg.usage.cache_read_input_tokens, out: msg.usage.output_tokens },
    };
  } catch (e) {
    // status bor — so'rov qabul qilinmagan; yo'q — aloqa javob o'rtasida uzilgan
    if (e instanceof Anthropic.APIError && e.status) e.rejected = e.status === 429 || e.status === 529 ? 'busy' : 'down';
    throw e;
  }
}
