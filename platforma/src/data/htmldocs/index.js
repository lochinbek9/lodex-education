import { textLoader } from '../../text.js';

// "HTML va CSS" darsligi (/html-css): mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Matn, misol va mashqlar o'zimizniki, atamalar va qoidalar MDN bilan solishtirilgan.
// Har mavzu: [slug, nomi, qisqacha mazmuni, MDN dagi manzili]
export const SECTIONS = [
  {
    id: 'kirish', title: 'Kirish', about: "Sahifa brauzerga qanday yetib keladi va birinchi sahifani qanday yozish kerak.",
    topics: [
      ['veb-qanday-ishlaydi', 'Veb qanday ishlaydi?', "Brauzer, server, so'rov va javob, HTML, CSS va JavaScript vazifasi", 'Learn_web_development/Getting_started/Web_standards/How_the_web_works'],
      ['birinchi-sahifa', 'Birinchi sahifa', "Teg, element, atribut, ichma-ich joylash, fayl yaratish", 'Learn_web_development/Core/Structuring_content/Basic_HTML_syntax'],
      ['hujjat-tuzilishi', 'Hujjat tuzilishi', "doctype, html, head, body, kodirovka va viewport", 'Learn_web_development/Getting_started/Your_first_website/Creating_the_content'],
      ['dasturchi-asboblari', 'Dasturchi asboblari', "Elements oynasi, DOM va manba kodi farqi, xatoni topish", 'Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools'],
    ],
  },
  {
    id: 'matn', title: 'Matn va havolalar', about: "Matnga tuzilma va ma'no berish, sahifalarni bir-biriga bog'lash.",
    topics: [
      ['sarlavha-paragraf', 'Sarlavha va paragraf', "h1–h6 darajalari, p, br, hr va pre", 'Learn_web_development/Core/Structuring_content/Headings_and_paragraphs'],
      ['royxatlar', "Ro'yxatlar", "ul, ol, dl, ichma-ich ro'yxat, raqamlashni boshqarish", 'Learn_web_development/Core/Structuring_content/Lists'],
      ['havolalar', 'Havolalar', "href, nisbiy va mutlaq yo'l, langar, target, mailto va tel", 'Learn_web_development/Core/Structuring_content/Creating_links'],
      ['matn-manosi', "Matnning ma'nosi", "strong, em, code, time, abbr, iqtibos va b, i farqi", 'Learn_web_development/Core/Structuring_content/Emphasis_and_importance'],
      ['belgilar-va-til', 'Maxsus belgilar va til', "&lt; &amp; &nbsp;, tutuq belgisi, UTF-8, lang", 'Glossary/Character_reference'],
    ],
  },
  {
    id: 'media', title: 'Rasm, media va jadval', about: "Rasm, video va jadvalni to'g'ri, tez va hammaga tushunarli qo'yish.",
    topics: [
      ['rasmlar', 'Rasmlar', "alt matni, o'lcham, format tanlash, loading, figure", 'Learn_web_development/Core/Structuring_content/HTML_images'],
      ['moslashuvchan-rasm', 'Ekranga mos rasm', "srcset, sizes, picture: kichik ekranga kichik fayl", 'Web/HTML/Guides/Responsive_images'],
      ['video-audio', 'Video, audio va iframe', "Boshqaruv, avtomatik ijro, subtitr, boshqa saytni joylash", 'Learn_web_development/Core/Structuring_content/HTML_video_and_audio'],
      ['svg', 'SVG', "Vektor rasm, viewBox, currentColor, ikonka qo'yish yo'llari", 'Learn_web_development/Core/Structuring_content/Including_vector_graphics_in_HTML'],
      ['jadvallar', 'Jadvallar', "thead, tbody, scope, colspan va rowspan, caption", 'Learn_web_development/Core/Structuring_content/HTML_table_basics'],
    ],
  },
  {
    id: 'tuzilma', title: 'Tuzilma va formalar', about: "Sahifa qismlarini nomlash, foydalanuvchidan ma'lumot olish va qidiruvga tayyorlash.",
    topics: [
      ['semantik-teglar', 'Semantik teglar', "header, nav, main, article, section, aside, footer va div", 'Learn_web_development/Core/Structuring_content/Structuring_documents'],
      ['formalar', 'Formalar', "form, label, name, GET va POST, tugma turlari", 'Learn_web_development/Extensions/Forms/Your_first_form'],
      ['maydon-turlari', 'Maydon turlari', "input turlari, select, textarea, datalist, autocomplete", 'Web/HTML/Reference/Elements/input'],
      ['forma-tekshiruvi', 'Forma tekshiruvi', "required, min, pattern, xato matni va server tekshiruvi", 'Learn_web_development/Extensions/Forms/Form_validation'],
      ['qulaylik', 'Hammaga qulay sahifa', "Klaviatura, ekran o'quvchi, ARIA, kontrast", 'Learn_web_development/Core/Accessibility/HTML'],
      ['sahifa-malumoti', "Sahifa haqida ma'lumot", "title, description, Open Graph, favicon, canonical", 'Learn_web_development/Core/Structuring_content/Webpage_metadata'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, source]) => ({ slug, title, about, source: `https://developer.mozilla.org/en-US/docs/${source}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
