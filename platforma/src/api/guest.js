import { read, write } from './client.js';

// 15 yoshgacha bo'lganlar kurslari (kursda guest: true) hisobsiz o'qiladi: natija shu brauzerda umumiy «mehmon» nomiga yoziladi
export const GUEST = 'mehmon';
export const learnerId = (user, course) => user?.id || (course?.guest ? GUEST : undefined);

export const guestName = () => read('guest', {}).name || '';
export const saveGuestName = name => write('guest', { name: name.trim() });

export const hasGuestProgress = () => Object.keys(read('progress', {})[GUEST] || {}).length > 0;

// Ro'yxatdan o'tganda mehmon natijasi va qoralamalari yangi hisobga ko'chadi
export function moveGuestTo(userId) {
  const { [GUEST]: mine, ...rest } = read('progress', {});
  if (!mine) return;
  write('progress', { ...rest, [userId]: mine });
  try {
    for (const key of Object.keys(localStorage)) {
      const m = key.match(/^lodex:(code|loyiha):mehmon:(.*)$/s);
      if (!m) continue;
      localStorage.setItem(`lodex:${m[1]}:${userId}:${m[2]}`, localStorage.getItem(key));
      localStorage.removeItem(key);
    }
    localStorage.removeItem('lodex:guest');
  } catch { /* xotira yo'q */ }
}
