import { read, write } from './client.js';
import { hasGuestBooks, moveBooksTo } from './docs.js';
import { mergeProgress } from './progress.js';

// 15 yoshgacha bo'lganlar kurslari (kursda guest: true) hisobsiz o'qiladi: natija shu brauzerda umumiy «mehmon» nomiga yoziladi
export const GUEST = 'mehmon';
export const learnerId = (user, course) => user?.id || (course?.guest ? GUEST : undefined);

export const guestName = () => read('guest', {}).name || '';
export const saveGuestName = name => write('guest', { name: name.trim() });

export const hasGuestProgress = () => Object.keys(read('progress', {})[GUEST] || {}).length > 0 || hasGuestBooks();

// Ro'yxatdan o'tganda yoki kirganda mehmon natijasi va qoralamalari hisobga ko'chadi. Hisobning o'z qoralamasi ustidan yozilmaydi
export function moveGuestTo(userId) {
  if (!hasGuestProgress()) return;
  mergeProgress(GUEST, userId);
  moveBooksTo(userId);
  try {
    for (const key of Object.keys(localStorage)) {
      // robot-sim-… — simulyator dasturlari (simulyator/app.js)
      const m = key.match(/^(lodex:code|lodex:loyiha|lodex:stol|robot-sim-program-v4|robot-sim-python-v2):mehmon:(.*)$/s);
      if (!m) continue;
      const own = `${m[1]}:${userId}:${m[2]}`;
      if (localStorage.getItem(own) != null) continue;
      localStorage.setItem(own, localStorage.getItem(key));
      localStorage.removeItem(key);
    }
    localStorage.removeItem('lodex:guest');
  } catch { /* xotira yo'q */ }
}
