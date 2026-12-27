// "12 ta loyiha" kitobining PDF nusxasi va muqova rasmi: npm run book
// Matn src/data/kids/loyihalar/ dan olinadi. Google Chrome kerak (faqat kitobni qayta yig'ishda, saytni yig'ishda emas).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kitob-'));
const server = await createServer({ root, configFile: false, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const { BOOK, PROJECTS, loadProject } = await server.ssrLoadModule('/src/data/kids/loyihalar/index.js');
const { parseProject } = await server.ssrLoadModule('/src/data/kids/loyihalar/render.js');
const { SITE_URL } = await server.ssrLoadModule('/src/config.js');
const docs = [];
for (const p of PROJECTS) docs.push({ ...p, ...parseProject(await loadProject(p.slug)) });
const kirish = parseProject(await loadProject('kirish')).parts[0].html;
await server.close();

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Kitob ichidagi loyiha havolasi — ichki sahifaga, darslik havolasi — saytga
const links = h => h.replace(/href="\/bolalar\/loyihalar\/([\w-]+)"/g, 'href="#$1"').replace(/href="\//g, `href="${SITE_URL}/`);
const PARTS = { 1: ['1-qism', 'Dasturlashsiz loyihalar', '11–13 yosh'], 2: ['2-qism', 'Python loyihalari', '14–15 yosh'], 3: ['3-qism', "O'z loyihangiz", 'Hamma uchun'] };
const marks = [[1, 0, 1, 1, 0], [0, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 1, 1, 1, 0], [1, 0, 1, 0, 1]];
const cover = `<section class="cover"><p class="brand">Lodex Education</p><svg viewBox="0 0 250 250">${marks.flatMap((r, y) => r.map((v, x) => `<rect x="${x * 50 + 3}" y="${y * 50 + 3}" width="44" height="44" rx="8" fill="${v ? (x + y) % 3 ? '#a5b4fc' : '#fbbf24' : 'rgba(255,255,255,.12)'}"/>`)).join('')}</svg><h1>Sun'iy intellekt</h1><p class="big">12 ta loyiha</p><p>11–15 yosh. Yasaymiz, sinaymiz, xatosini topamiz.</p></section>`;

function page(nums) {
  const toc = PARTS_LIST.map(part => `<h3>${PARTS[part].slice(0, 2).join('. ')}</h3><ol start="${docs.findIndex(d => d.part === part) + 1}">${docs.filter(d => d.part === part).map(d => `<li><a href="#${d.slug}"><span>${esc(d.title)}</span><i></i><span>${nums[d.slug] ?? ''}</span></a></li>`).join('')}</ol>`).join('');
  const body = docs.map((d, i) => {
    const [a, b, c] = PARTS[d.part];
    const divider = docs[i - 1]?.part === d.part || d.part === 3 ? '' : `<section class="part"><p>${a}</p><h1>${b}</h1><p>${c}</p></section>`;
    const parts = d.parts.map(p => (p.code ? `<pre class="kod">${esc(p.code)}</pre><p class="cap">Natija</p><pre class="natija">${esc(p.out)}</pre>` : p.html)).join('');
    return `${divider}<section class="loyiha" id="${d.slug}"><p class="nth">${i + 1}-loyiha</p><h1>${esc(d.title)}</h1><p class="meta">${c}, ${d.minutes ? `${d.minutes} daqiqa, ` : ''}${esc(d.tool)}</p>${parts}</section>`;
  }).join('');
  const teacher = `<section class="part" id="oqituvchi"><p>Ilova</p><h1>O'qituvchiga</h1><p>Javoblar, qoqiladigan joylar va maslahatlar</p></section><section class="loyiha">${docs.map((d, i) => `<h2>${i + 1}. ${esc(d.title)}</h2>${d.teacher}`).join('')}</section>`;
  return links(`<!doctype html><html lang="uz"><meta charset="utf-8"><title>${esc(BOOK.title)}</title><style>
@page { size: A4; margin: 15mm 17mm 17mm; @bottom-center { content: counter(page); font: 10px Helvetica, Arial, sans-serif; color: #64748b; } }
@page toliq { margin: 0; @bottom-center { content: none; } }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 11pt/1.5 Inter, "Helvetica Neue", Helvetica, Arial, sans-serif; color: #1e293b; }
.cover, .part { page: toliq; height: 297mm; overflow: hidden; break-after: page; display: flex; flex-direction: column; justify-content: center; padding: 0 28mm; color: #fff; background: #312e81; }
.cover svg { width: 82mm; margin: 14mm 0; } .cover h1 { font-size: 46pt; } .cover .big { font-size: 28pt; font-weight: 700; color: #fbbf24; margin: 2mm 0 8mm; } .cover p, .part p { margin: 0; font-size: 14pt; } .cover .brand { font-weight: 700; }
.part { background: #4338ca; } .part h1 { font-size: 36pt; margin: 4mm 0; }
.loyiha, .toc { break-after: page; }
h1 { font-size: 24pt; line-height: 1.15; margin: 1mm 0 2mm; color: inherit; } h2 { font-size: 15pt; margin: 6mm 0 1.5mm; color: #312e81; break-after: avoid; } h3 { font-size: 12.5pt; margin: 6mm 0 2mm; break-after: avoid; }
.nth { color: #4338ca; font-weight: 700; margin: 0; } .meta { color: #64748b; margin: 0 0 6mm; }
p { margin: 0 0 2.5mm; orphans: 3; widows: 3; } ul, ol { margin: 0 0 3mm; padding-left: 6mm; } li { margin-bottom: 1.2mm; } a { color: #4338ca; text-decoration: none; }
code { font: 0.9em Menlo, Consolas, monospace; background: #f1f5f9; border-radius: 3px; padding: 0 3px; }
pre { font: 8.8pt/1.5 Menlo, Consolas, monospace; white-space: pre-wrap; border-radius: 6px; padding: 3mm 4mm; margin: 0 0 3mm; } pre.kod { background: #f1f5f9; } pre.natija { border: 1px dashed #94a3b8; break-inside: avoid; } .cap { font-size: 9.5pt; color: #64748b; margin: 0 0 1mm; break-after: avoid; }
table { width: 100%; border-collapse: collapse; margin: 0 0 4mm; font-size: 10.2pt; } th, td { border: 1px solid #cbd5e1; padding: 1.3mm 2.4mm; text-align: left; vertical-align: top; height: 7.5mm; } .doc-table { break-inside: avoid; } #oz-loyihangiz .doc-table:first-of-type th:first-child { width: 45%; } th { background: #eef2ff; } tr { break-inside: avoid; }
figure { margin: 4mm 0; } figure svg { width: 100%; max-width: 150mm; display: block; margin: auto; } .kataklar { display: flex; flex-wrap: wrap; gap: 7mm; margin: 4mm 0; } .katak { width: 17mm; text-align: center; break-inside: avoid; } .katak svg { width: 100%; display: block; }
.toc ol { list-style: none; padding: 0; } .toc a { display: flex; gap: 2mm; color: inherit; } .toc i { flex: 1; border-bottom: 1px dotted #94a3b8; margin-bottom: 1.5mm; }
.colophon { margin-top: 12mm; font-size: 9.5pt; color: #64748b; }
</style>${cover}<section class="toc"><h1>Mundarija</h1>${toc}<h3><a href="#oqituvchi"><span>Ilova. O'qituvchiga</span><i></i><span>${nums.oqituvchi ?? ''}</span></a></h3><p class="colophon">Lodex Education, 2026. Matn, misollar va chizmalar shu platforma uchun yozilgan. Kod natijalari ishga tushirib tekshirilgan. Kodni o'zgartirib ko'rish mumkin bo'lgan nusxasi: ${SITE_URL}/bolalar/loyihalar</p></section><section class="loyiha"><h1>Kitobdan qanday foydalaniladi</h1>${kirish}</section>${body}${teacher}</html>`);
}
const PARTS_LIST = [1, 2, 3];
const pdf = path.join(root, 'public/kitoblar', `${BOOK.file}.pdf`);
const chrome = (...args) => { const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${path.join(tmp, 'profil')}`, ...args], { encoding: 'utf8' }); if (r.status !== 0) throw new Error(r.stderr || String(r.error)); };
const print = nums => { fs.writeFileSync(path.join(tmp, 'k.html'), page(nums)); chrome('--no-pdf-header-footer', `--print-to-pdf=${pdf}`, `file://${path.join(tmp, 'k.html')}`); };

// Birinchi bosishda sahifa raqamlari PDF ichidagi havolalardan aniqlanadi, ikkinchisida mundarijaga yoziladi
print({});
const pages = () => {
  const raw = fs.readFileSync(pdf, 'latin1'), order = [];
  const walk = id => { const kids = raw.match(new RegExp(`\\n${id} 0 obj\\n<</Type /Pages[\\s\\S]*?/Kids \\[([^\\]]*)\\]`)); if (kids) [...kids[1].matchAll(/(\d+) 0 R/g)].forEach(m => walk(m[1])); else order.push(id); };
  walk(raw.match(/\/Type \/Catalog\s*\/Pages (\d+) 0 R/)[1]);
  return [Object.fromEntries([...docs.map(d => d.slug), 'oqituvchi'].map(x => [x, order.indexOf(raw.match(new RegExp(`/${x} \\[(\\d+) 0 R`))[1]) + 1])), order.length];
};
const [nums] = pages();
print(nums);
const [again, count] = pages();
if (JSON.stringify(nums) !== JSON.stringify(again)) throw new Error('sahifa raqamlari siljidi');
fs.writeFileSync(path.join(tmp, 'm.html'), `<style>body{margin:0;width:794px;height:1123px;overflow:hidden}${page({}).match(/<style>([\s\S]*?)<\/style>/)[1].replace(/@page[\s\S]*?\} \}/g, '')}.cover{height:1123px}</style>${cover}`);
const png = path.join(tmp, 'm.png');
chrome('--window-size=794,1123', '--hide-scrollbars', `--screenshot=${png}`, `file://${path.join(tmp, 'm.html')}`);
spawnSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '--resampleHeight', '480', png, '--out', pdf.replace('.pdf', '.jpg')]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`OK: ${count} bet, ${(fs.statSync(pdf).size / 1e6).toFixed(1)} MB`, JSON.stringify(nums));
