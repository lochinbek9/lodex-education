import { read, write } from './client.js';

// AI yordamchi: javob server/ai.js dan oqim bo'lib keladi. Kalit ulanmagan saytda tugmalar umuman ko'rinmaydi.
let status = null;
// 'google' | 'anthropic' | null (o'chiq)
export const aiProvider = () => (status ??= fetch('/api/ai').then(r => r.json()).then(d => (d.on ? d.provider : null)).catch(() => { status = null; return null; }));

// Rozilik kompaniya bo'yicha: xizmat almashsa, qaytadan so'raladi
// Word ustozi boshqa ma'lumot (hujjat) yuboradi, shuning uchun roziligi alohida: scope = ':word'
export const aiAgreed = (provider, scope = '') => read(`ai:agreed${scope}`, null) === provider;
export const aiAgree = (provider, scope = '') => write(`ai:agreed${scope}`, provider);

function userId() {
  let id = read('ai:user', null);
  if (!id) { id = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); write('ai:user', id); }
  return id;
}

export const AI_MAX_CODE = 6000;

// Natija: 'ok' | 'cut' | 'refused' | 'limit' | 'budget' | 'busy' | 'off' | 'down' | 'bad'
export async function askAi({ onText, onAnswer, signal, result, ...q }) {
  try {
    const res = await fetch('/api/ai', {
      method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...q, result: result?.slice(0, 2000), user: userId() }),
    });
    if (!res.ok) return (await res.json().catch(() => ({}))).error || 'down';
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let buf = '';
    let end = 'down';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return end;
      buf += value;
      const lines = buf.split('\n');
      buf = lines.pop();
      for (const line of lines) {
        const m = JSON.parse(line);
        if (m.t) onText(m.t);
        if (m.a) onAnswer(m.a);
        if (m.end) end = m.end;
      }
    }
  } catch {
    return 'down';
  }
}
