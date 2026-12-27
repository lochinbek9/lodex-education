import colors from 'tailwindcss/colors';

// Tungi rejim palitrasi. Sinflar (bg-white, text-ink, border-slate-200...) o'zgarmaydi: ularning rangi CSS o'zgaruvchida
// turadi va <html class="dark"> bo'lganda almashadi. Fon, matn va chegara alohida: masalan, bg-brand-600 tugma
// kunduzi ham, tunda ham bir xil, text-brand-600 esa tunda ochroq.
const PAGE = '#0b1220', CARD = '#131c2e';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb = h => hex(h).join(' ');
const mix = (a, b, k) => hex(a).map((x, i) => Math.round(x * k + hex(b)[i] * (1 - k))).join(' ');

export function tungi(brand, ink) {
  const pal = { brand, slate: colors.slate, amber: colors.amber, emerald: colors.emerald, red: colors.red, violet: colors.violet, sky: colors.sky, pink: colors.pink, rose: colors.rose, teal: colors.teal, lime: colors.lime, indigo: colors.indigo };
  const light = {}, dark = {}, bg = {}, text = {}, border = {};
  const add = (out, kind, name, shade, day, night) => {
    const v = `--${kind}-${name}${shade ? `-${shade}` : ''}`;
    light[v] = day; dark[v] = night;
    const value = `rgb(var(${v}) / <alpha-value>)`;
    if (shade) (out[name] ??= {})[shade] = value; else out[name] = value;
  };
  const slateBg = { 50: '#18233a', 100: '#202c44', 200: '#2c3a56', 300: '#475569' };
  const slateBorder = { 100: '#202c44', 200: '#2a3852', 300: '#41506d' };
  for (const [name, c] of Object.entries(pal)) {
    if (name === 'slate') {
      for (const s in slateBg) add(bg, 'bg', name, s, rgb(c[s]), rgb(slateBg[s]));
      for (const s in slateBorder) add(border, 'bd', name, s, rgb(c[s]), rgb(slateBorder[s]));
      continue;
    }
    for (const [s, k] of [[50, 0.13], [100, 0.2], [200, 0.3]]) add(bg, 'bg', name, s, rgb(c[s]), mix(c[500], CARD, k));
    for (const [s, k] of [[100, 0.3], [200, 0.4], [300, 0.5]]) add(border, 'bd', name, s, rgb(c[s]), mix(c[500], CARD, k));
    for (const [s, n] of [[500, 400], [600, 400], [700, 300], [800, 200], [900, 200]]) add(text, 'tx', name, s, rgb(c[s]), rgb(c[n]));
  }
  add(bg, 'bg', 'page', '', '255 255 255', rgb(PAGE));
  add(bg, 'bg', 'white', '', '255 255 255', rgb(CARD));
  text.ink = {};
  for (const [k, n] of [['DEFAULT', '#e8edf5'], ['soft', '#c3cddc'], ['mute', '#94a3b8']]) add(text, 'tx', 'ink', k, rgb(ink[k]), rgb(n));
  return {
    theme: { backgroundColor: bg, textColor: text, borderColor: border, gradientColorStops: { ...bg, white: bg.page } },
    // Chop etishda doim kunduzgi ranglar. .yorug — tunda ham och qoladigan joy (chizmalar, sertifikat)
    plugin: ({ addBase }) => addBase({
      ':root, .yorug': { ...light, 'color-scheme': 'light' },
      '@media screen': { '.dark': { ...dark, 'color-scheme': 'dark' } },
    }),
  };
}
