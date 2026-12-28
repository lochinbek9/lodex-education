// Hujjatni faylga saqlash: docx kutubxonasi faqat shu paytda yuklanadi. kind: 'docx' | 'dotx'
const download = (blob, file) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
export async function saveFile(json, raw, kind = 'docx') {
  const { picsOf, toBlob } = await import('./docx.js');
  const name = raw.trim().replace(/\.(docx|dotx)$/i, '').replace(/[\\/:*?"<>|]+/g, '-') || 'hujjat', files = {};
  for (const x of picsOf(json)) { const r = await fetch(`/word/${x}.png`); if (!r.ok) throw new Error('rasm'); files[x] = await r.arrayBuffer(); }
  download(await toBlob(json, files, kind), `${name}.${kind}`);
}
