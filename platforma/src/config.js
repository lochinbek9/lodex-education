// Brend va umumiy sozlamalar — nomni shu yerda o'zgartirish kifoya
export const BRAND = {
  name: 'Lodex',
  suffix: 'Education',
  tagline: "AI, dasturlash va robototexnikani o'zbek tilida o'rganing",
  supportEmail: '',          // haqiqiy manzil qo'yilganda footerda ko'rinadi
};

// Loyiha asoschisi ("Biz haqimizda" sahifasi). Ism bo'sh bo'lsa, bo'lim ko'rinmaydi
export const FOUNDER = { name: 'Lochinbek Dehkonov', photo: '/asoschi.jpg' };

// Sayt manzili: sitemap.xml va havola ulashilgandagi ko'rinish uchun. Domen o'zgarsa, shu yerda yangilang
export const SITE_URL = 'https://lodex-education.vercel.app';

// Google Search Console bergan tasdiqlash kodi: <meta name="google-site-verification" content="SHU YER">. Maxfiy emas
export const GOOGLE_VERIFY = '';

export const LINKS = {
  simulator: '/simulyator/',
  mentorGuide: '/qollanma/',
};
