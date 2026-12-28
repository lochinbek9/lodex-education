// Hamma Word darslari bitta ro'yxatda: server va tekshiruv skriptlari uchun. Sayt har modulni alohida yuklaydi (index.js)
import { WORD_LESSONS as birinchi } from './word.js';
import { WORD_LESSONS as uzun } from './uzun.js';
import { WORD_LESSONS as bezak } from './bezak.js';
import { WORD_LESSONS as loyiha } from './loyiha.js';
import { WORD_LESSONS as aniq } from './aniq.js';
import { WORD_LESSONS as kurs } from './kurs.js';
import { WORD_LESSONS as birga } from './birga.js';
import { WORD_LESSONS as ish } from './ish.js';

export const WORD_LESSONS = { ...birinchi, ...uzun, ...bezak, ...loyiha, ...aniq, ...kurs, ...birga, ...ish };
