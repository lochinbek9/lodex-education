import { textLoader } from '../../../text.js';
// "Sun'iy intellekt: 12 ta loyiha" kitobi. Matn shu papkadagi <slug>.md fayllarida.
// PDF nusxasi: npm run book (public/kitoblar/ai-loyihalar.pdf)
export const PROJECTS = [
  { slug: 'savol-daraxti', part: 1, title: "Hayvonni topadigan daraxt", minutes: 60, tool: "qog'oz", about: "Misollarga qarab savol tanlaymiz va qaror daraxtini quramiz." },
  { slug: 'raqam-taniydigan-qogoz', part: 1, title: "Raqamni taniydigan qog'oz", minutes: 60, tool: "qog'oz, sinf", about: "Butun sinf bitta modelga aylanadi va qo'lyozma raqamni taniydi." },
  { slug: 'organadigan-quti', part: 1, title: "O'ynab o'rganadigan quti", minutes: 90, tool: "stakan, cho'p", about: "Yettita stakan o'yinda yutishni mukofot orqali o'rganadi." },
  { slug: 'kayfiyat-olchagich', part: 1, title: "Kayfiyat o'lchagich", minutes: 60, tool: "qog'oz", about: "Sharh ijobiymi yoki salbiymi: so'zlarning bahosini misollardan hisoblaymiz." },
  { slug: 'narsani-ajratadigan-kamera', part: 1, title: "Narsani ajratadigan kamera", minutes: 90, tool: "kamera, internet", about: "Haqiqiy neyron tarmoqni qog'oz va plastikni ajratishga o'rgatamiz." },
  { slug: 'sharh-baholovchi', part: 2, title: "Sharhni baholaydigan dastur", minutes: 90, tool: "Python", about: "Kayfiyat o'lchagichni dasturga aylantiramiz va aniqligini o'lchaymiz." },
  { slug: 'raqam-taniydigan-dastur', part: 2, title: "Raqam taniydigan dastur", minutes: 90, tool: "Python", about: "Dastur buzilgan rasmni taniydi va o'zini minglab rasmda sinaydi." },
  { slug: 'ozi-organadigan-oyinchi', part: 2, title: "O'zi o'rganadigan o'yinchi", minutes: 120, tool: "Python", about: "Kompyuter besh yuzta o'yindan yutish sirini o'zi topadi." },
  { slug: 'kitob-tavsiyachi', part: 2, title: "Kitob tavsiya qiladigan dastur", minutes: 90, tool: "Python", about: "O'xshash did asosida tavsiya beramiz va uni halol tekshiramiz." },
  { slug: 'gap-davom-ettiruvchi', part: 2, title: "Gap tuzadigan dastur", minutes: 90, tool: "Python", about: "Keyingi so'zni tanlaydigan kichik til modelini yozamiz." },
  { slug: 'maktab-yordamchisi', part: 2, title: "Maktab yordamchisi", minutes: 120, tool: "Python", about: "Savolga javob beradigan va bilmasa «bilmayman» deydigan dastur." },
  { slug: 'oz-loyihangiz', part: 3, title: "O'z loyihangiz", minutes: null, tool: "3–4 hafta", about: "Muammodan himoyagacha: pasport, sinov jurnali va 30 ballik baholash." },
];
export const BOOK = { title: "Sun'iy intellekt: 12 ta loyiha", file: 'ai-loyihalar' };

const files = import.meta.glob('./*.md', { query: '?raw', import: 'default' });
export const loadProject = textLoader(slug => files[`./${slug}.md`]());
