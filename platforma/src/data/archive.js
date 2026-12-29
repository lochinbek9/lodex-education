// Yopilgan kurslar: ro'yxatlarda ko'rinmaydi, manzili boshqa sahifaga yo'naltiriladi, olingan sertifikat esa ochiq qoladi.
// python-noldan darslikka qo'shildi: loyihalar va imtihon data/pydocs/ da.
export const ARCHIVE = [
  { slug: 'python-noldan', to: '/python', title: { uz: 'Python: noldan murakkabgacha', ru: 'Python: с нуля до сложного' } },
];
export const findArchived = slug => ARCHIVE.find(c => c.slug === slug) || null;
// Eski kursdagi loyiha → yangi mavzu (birinchi mashqi o'sha topshiriq)
export const OLD_PROJECTS = { 'py8-1': 'loyiha-robot-tili', 'py8-2': 'loyiha-labirint', 'py8-3': 'loyiha-datchik' };
