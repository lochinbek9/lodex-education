// Ustozning ovozi: gaplar oldindan audio qilingan (scripts/ovoz.mjs), kaliti — gapning o'zidan olingan raqam
import OVOZ from '../../data/ofis/ovoz.json' with { type: 'json' };

// cyrb53: bir xil gap doim bir xil fayl nomini beradi
export function keyOf(text) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const c of text) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
const keys = new Set(OVOZ.keys);
export const VOICES = OVOZ.voices;
export const voiced = text => keys.has(keyOf(text));

let audio, finish;
export function hush() { audio?.pause(); finish?.(); }
// Gap tugaganda bajariladi; audio bo'lmasa yoki brauzer ruxsat bermasa darhol
export function speak(text, voice) {
  hush();
  if (!voice || !voiced(text)) return Promise.resolve();
  audio ??= new Audio();
  return new Promise(ok => {
    const end = () => { clearTimeout(limit); if (finish === end) finish = null; ok(); };
    const limit = setTimeout(end, 30000);
    finish = end;
    audio.onended = end; audio.onerror = end;
    audio.src = `/ovoz/word/${voice}/${keyOf(text)}.mp3`;
    audio.play().catch(end);
  });
}
