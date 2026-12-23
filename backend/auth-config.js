// Admin kirishining maxfiy qismlari. Bu yerda hech qanday qiymat qattiq yozilmaydi.
//
// Tarix: avval JWT kaliti shu repoda ochiq turgan, admin esa har yig'ishda 'admin123'
// paroli bilan yaratilgan. Baza yo'qolsa parol o'sha holatga qaytardi, kalitni bilgan
// odam esa parolsiz ham token yasay olardi (2026-12 da aniqlangan).
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const LEGACY_DEFAULT_PASSWORD = 'admin123'; // faqat eski yozuvni tanib, o'chirish uchun
const MIN_PASSWORD_LENGTH = 12;

function loadJwtSecret() {
  const secret = (process.env.JWT_SECRET || '').trim();
  if (secret.length >= 32) return secret;
  if (process.env.NODE_ENV === 'production') {
    // Jim ishlab ketgandan ko'ra ishga tushmagan ma'qul: kalitsiz admin himoyasiz qoladi.
    throw new Error('JWT_SECRET sozlanmagan yoki 32 belgidan qisqa. Yarating: openssl rand -hex 32');
  }
  // Ishlab chiqishda: har ishga tushishda yangi tasodifiy kalit (qayta kirish kerak bo'ladi).
  return crypto.randomBytes(32).toString('hex');
}

// Eski standart parolli adminni kirib bo'lmaydigan holatga keltiradi.
// Qaytaradi: nechta yozuv zararsizlantirilgani.
function neutralizeDefaultAdmins(db) {
  const admins = db.prepare('SELECT id, password FROM admins').all();
  let count = 0;
  for (const a of admins) {
    if (bcrypt.compareSync(LEGACY_DEFAULT_PASSWORD, a.password)) {
      const unknowable = bcrypt.hashSync(crypto.randomBytes(32).toString('hex'), 10);
      db.prepare('UPDATE admins SET password = ? WHERE id = ?').run(unknowable, a.id);
      count += 1;
    }
  }
  return count;
}

module.exports = { JWT_SECRET: loadJwtSecret(), neutralizeDefaultAdmins, MIN_PASSWORD_LENGTH, LEGACY_DEFAULT_PASSWORD };
