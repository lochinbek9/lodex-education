// Git obyektlari: hash haqiqiy Git bilan bir xil chiqadi (npm run test:git solishtiradi).
const enc = new TextEncoder();
export const bytes = s => enc.encode(s);

export function sha1(data) {
  const n = data.length, len = ((n + 8) >> 6) + 1, w = new Uint32Array(80), m = new DataView(new ArrayBuffer(len * 64));
  data.forEach((b, i) => m.setUint8(i, b));
  m.setUint8(n, 0x80); m.setUint32(len * 64 - 4, n * 8);
  let h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
  const rot = (x, k) => (x << k) | (x >>> (32 - k));
  for (let o = 0; o < len * 64; o += 64) {
    for (let i = 0; i < 80; i++) w[i] = i < 16 ? m.getUint32(o + i * 4) : rot(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    let [a, b, c, d, e] = h;
    for (let i = 0; i < 80; i++) {
      const [f, k] = i < 20 ? [(b & c) | (~b & d), 0x5a827999] : i < 40 ? [b ^ c ^ d, 0x6ed9eba1] : i < 60 ? [(b & c) | (b & d) | (c & d), 0x8f1bbcdc] : [b ^ c ^ d, 0xca62c1d6];
      [a, b, c, d, e] = [(rot(a, 5) + f + e + k + w[i]) >>> 0, a, rot(b, 30) >>> 0, c, d];
    }
    h = [a, b, c, d, e].map((x, i) => (x + h[i]) >>> 0);
  }
  return h.map(x => x.toString(16).padStart(8, '0')).join('');
}

const join = list => { const out = new Uint8Array(list.reduce((s, x) => s + x.length, 0)); let o = 0; for (const x of list) { out.set(x, o); o += x.length; } return out; };
const hash = (type, body) => sha1(join([bytes(`${type} ${body.length}\0`), body]));
export const stamp = p => `${p.name} <${p.email}> ${p.time} +0500`;
export const commitText = c => `tree ${c.tree}\n${c.parents.map(p => `parent ${p}\n`).join('')}author ${stamp(c.author)}\ncommitter ${stamp(c.committer)}\n\n${c.message}`;

// Obyektlar ombori: Map(oid → obyekt). Hammasi yozilgandan keyin o'zgarmaydi
export function put(objects, o) {
  const body = o.type === 'blob' ? bytes(o.data) : o.type === 'commit' ? bytes(commitText(o)) : o.type === 'tag' ? bytes(`object ${o.object}\ntype commit\ntag ${o.tag}\ntagger ${stamp(o.tagger)}\n\n${o.message}`)
    : join(o.entries.flatMap(e => [bytes(`${e.mode} ${e.name}\0`), Uint8Array.from(e.oid.match(/../g), x => parseInt(x, 16))]));
  const oid = hash(o.type, body);
  if (!objects.has(oid)) objects.set(oid, { ...o, size: body.length });
  return oid;
}

// files: Map(yo'l → blob oid) → ildiz tree
export function writeTree(objects, files, prefix = '') {
  const entries = new Map();
  for (const [path, oid] of files) {
    if (!path.startsWith(prefix)) continue;
    const [name, ...more] = path.slice(prefix.length).split('/');
    if (!more.length) entries.set(name, { mode: '100644', name, oid });
    else if (!entries.has(name)) entries.set(name, { mode: '40000', name, oid: writeTree(objects, files, `${prefix}${name}/`) });
  }
  const key = e => (e.mode === '40000' ? `${e.name}/` : e.name);
  return put(objects, { type: 'tree', entries: [...entries.values()].sort((a, b) => cmp(key(a), key(b))) });
}
export const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
export function readTree(objects, oid, prefix = '', out = new Map()) {
  for (const e of objects.get(oid).entries) { if (e.mode === '40000') readTree(objects, e.oid, `${prefix}${e.name}/`, out); else out.set(prefix + e.name, e.oid); }
  return out;
}
