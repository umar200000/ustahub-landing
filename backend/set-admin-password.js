// Admin parolini o'rnatadi yoki almashtiradi. Parol ekranda ko'rinmaydi va hech qayerga
// yozilmaydi — bazada faqat uning xeshi saqlanadi.
//
//   docker exec -it ustahub-landing-backend node set-admin-password.js [login]
const readline = require('readline');
const bcrypt = require('bcryptjs');
const db = require('./database');
const { MIN_PASSWORD_LENGTH, LEGACY_DEFAULT_PASSWORD } = require('./auth-config');

const username = (process.argv[2] || 'admin').trim();

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(question)) rl.output.write(s); }; // kiritilgan belgilar ko'rsatilmaydi
    rl.question(question, (answer) => { rl.close(); process.stdout.write('\n'); resolve(answer); });
  });
}

(async () => {
  if (!process.stdin.isTTY) {
    console.error('Bu buyruq interaktiv terminalda ishlatiladi (docker exec -it ...).');
    process.exit(2);
  }
  const p1 = await ask(`"${username}" uchun yangi parol (kamida ${MIN_PASSWORD_LENGTH} belgi): `);
  if (p1.length < MIN_PASSWORD_LENGTH) { console.error('Parol juda qisqa.'); process.exit(1); }
  if (p1 === LEGACY_DEFAULT_PASSWORD) { console.error('Bu parol taqiqlangan.'); process.exit(1); }
  const p2 = await ask('Parolni takrorlang: ');
  if (p1 !== p2) { console.error('Parollar mos kelmadi.'); process.exit(1); }

  const hash = bcrypt.hashSync(p1, 12);
  const existing = db.prepare('SELECT id FROM admins WHERE username = ?').get(username);
  if (existing) db.prepare('UPDATE admins SET password = ? WHERE id = ?').run(hash, existing.id);
  else db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)').run(username, hash);
  console.log(existing ? `"${username}" paroli almashtirildi.` : `"${username}" yaratildi.`);
})();
