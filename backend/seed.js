const db = require('./database');
const bcrypt = require('bcryptjs');

// Seed admin
const adminPassword = bcrypt.hashSync('admin123', 10);
const insertAdmin = db.prepare('INSERT OR IGNORE INTO admins (username, password) VALUES (?, ?)');
insertAdmin.run('admin', adminPassword);

// Seed hero
// Hero sarlavhasi ataylab bazaga yozilmaydi: frontend uni
// src/lib/content.js dan oladi, chunki u yerda "taksi chaqirgandek" qismi
// alohida rangda ajratiladi. Admin paneldan qiymat kiritilsa — o'sha ustun turadi.
db.prepare('DELETE FROM hero').run();

// Seed stats
db.prepare('DELETE FROM stats').run();
const insertStat = db.prepare('INSERT INTO stats (value, label_uz, label_ru, label_en, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
insertStat.run('12,500+', 'Professional ustalar', 'Профессиональных мастеров', 'Professional masters', 'users', 1);
insertStat.run('98%', 'Mijozlar mamnuniyati', 'Довольных клиентов', 'Client satisfaction', 'heart', 2);
insertStat.run('350+', 'Kunlik buyurtmalar', 'Заказов в день', 'Daily orders', 'clipboard', 3);
insertStat.run('50+', 'Xizmat turlari', 'Видов услуг', 'Service types', 'grid', 4);

// Seed categories
db.prepare('DELETE FROM subcategories').run();
db.prepare('DELETE FROM categories').run();
const insertCat = db.prepare('INSERT INTO categories (name_uz, name_ru, name_en, icon, sort_order) VALUES (?, ?, ?, ?, ?)');
const insertSub = db.prepare('INSERT INTO subcategories (category_id, name_uz, name_ru, name_en) VALUES (?, ?, ?, ?)');

const categories = [
  { uz: 'Qurilish va ta\'mirlash', ru: 'Строительство и ремонт', en: 'Construction & repair', icon: 'building', subs: [
    { uz: 'Santexnik', ru: 'Сантехник', en: 'Plumber' },
    { uz: 'Elektrik', ru: 'Электрик', en: 'Electrician' },
    { uz: 'Bo\'yoqchi', ru: 'Маляр', en: 'Painter' },
    { uz: 'Plastik oyna', ru: 'Пластиковые окна', en: 'PVC windows' },
  ]},
  { uz: 'Avto xizmatlar', ru: 'Авто услуги', en: 'Auto services', icon: 'car', subs: [
    { uz: 'Avtoelektrik', ru: 'Автоэлектрик', en: 'Auto electrician' },
    { uz: 'Shina xizmati', ru: 'Шиномонтаж', en: 'Tyre service' },
    { uz: 'Yo\'lda yordam', ru: 'Помощь на дороге', en: 'Roadside assistance' },
  ]},
  { uz: 'Texnikani ta\'mirlash', ru: 'Ремонт техники', en: 'Appliance repair', icon: 'wrench', subs: [
    { uz: 'Kir yuvish mashinasi', ru: 'Стиральная машина', en: 'Washing machine' },
    { uz: 'Muzlatgich', ru: 'Холодильник', en: 'Refrigerator' },
    { uz: 'Konditsioner', ru: 'Кондиционер', en: 'Air conditioner' },
  ]},
  { uz: 'Maishiy xizmatlar', ru: 'Бытовые услуги', en: 'Household services', icon: 'home', subs: [
    { uz: 'Tozalash', ru: 'Уборка', en: 'Cleaning' },
    { uz: 'Ko\'chish', ru: 'Переезд', en: 'Moving' },
    { uz: 'Soatlik usta', ru: 'Мастер на час', en: 'Handyman by the hour' },
  ]},
  { uz: 'Ta\'lim va kurslar', ru: 'Обучение и курсы', en: 'Education & courses', icon: 'book', subs: [
    { uz: 'Repetitor', ru: 'Репетитор', en: 'Tutor' },
    { uz: 'Til kurslari', ru: 'Языковые курсы', en: 'Language courses' },
    { uz: 'Musiqa', ru: 'Музыка', en: 'Music' },
  ]},
  { uz: 'Go\'zallik va salomatlik', ru: 'Красота и здоровье', en: 'Beauty & health', icon: 'sparkles', subs: [
    { uz: 'Sartarosh', ru: 'Парикмахер', en: 'Barber' },
    { uz: 'Manikyur', ru: 'Маникюр', en: 'Manicure' },
    { uz: 'Massaj', ru: 'Массаж', en: 'Massage' },
  ]},
  { uz: 'Reklama va marketing', ru: 'Реклама и маркетинг', en: 'Advertising & marketing', icon: 'megaphone', subs: [
    { uz: 'Dizayner', ru: 'Дизайнер', en: 'Designer' },
    { uz: 'SMM', ru: 'SMM', en: 'SMM' },
    { uz: 'Videograf', ru: 'Видеограф', en: 'Videographer' },
  ]},
  { uz: 'Yuristlar va moliya', ru: 'Юристы и финансы', en: 'Legal & finance', icon: 'scale', subs: [
    { uz: 'Yurist', ru: 'Юрист', en: 'Lawyer' },
    { uz: 'Buxgalter', ru: 'Бухгалтер', en: 'Accountant' },
    { uz: 'Soliq maslahati', ru: 'Налоговая консультация', en: 'Tax consulting' },
  ]},
];

categories.forEach((cat, i) => {
  const result = insertCat.run(cat.uz, cat.ru, cat.en, cat.icon, i + 1);
  cat.subs.forEach(sub => {
    insertSub.run(result.lastInsertRowid, sub.uz, sub.ru, sub.en);
  });
});

// Seed how it works
db.prepare('DELETE FROM how_it_works').run();
const insertStep = db.prepare('INSERT INTO how_it_works (step_number, title_uz, title_ru, title_en, description_uz, description_ru, description_en, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
insertStep.run(1, 'Arizani qoldiring', 'Оставьте заявку', 'Leave a request',
  'Xizmat turini tanlang va vazifani qisqacha tasvirlab bering. Bir daqiqa vaqt oladi.',
  'Выберите тип услуги и коротко опишите задачу. Занимает одну минуту.',
  'Choose the service type and briefly describe the task. It takes one minute.', 'search', 1);
insertStep.run(2, 'Ustalar javob beradi', 'Мастера откликаются', 'Masters respond',
  'Yaqin atrofdagi tekshirilgan ustalar arizangizni ko\'radi va o\'z taklifini yozadi.',
  'Проверенные мастера рядом видят вашу заявку и присылают своё предложение.',
  'Verified masters nearby see your request and send you their offer.', 'user-check', 2);
insertStep.run(3, 'Ustani tanlang', 'Выберите мастера', 'Choose a master',
  'Reyting, ish fotolari va narxni solishtiring. Yakuniy tanlov — siznikida.',
  'Сравните рейтинг, фото работ и цену. Финальный выбор — за вами.',
  'Compare ratings, work photos and prices. The final choice is yours.', 'calendar', 3);
insertStep.run(4, 'Ish va baho', 'Работа и оценка', 'Work and rating',
  'Usta keladi va ishni bajaradi. To\'lovni bevosita qilasiz va sharh qoldirasiz.',
  'Мастер приезжает и выполняет работу. Оплачиваете напрямую и оставляете отзыв.',
  'The master arrives and does the work. You pay directly and leave a review.', 'star', 4);

// Seed features
db.prepare('DELETE FROM features').run();
const insertFeature = db.prepare('INSERT INTO features (title_uz, title_ru, title_en, description_uz, description_ru, description_en, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
insertFeature.run('myID orqali tasdiqlangan', 'Подтверждение через myID', 'Verified through myID',
  'Har bir ustaning shaxsi davlat myID tizimi orqali tekshiriladi. Siz uyingizga kim kelayotganini aniq bilasiz.',
  'Личность каждого мастера проверяется через государственную систему myID. Вы точно знаете, кто приходит к вам домой.',
  'Every master\'s identity is checked through the state myID system. You know exactly who is coming to your home.', 'myid', 1);
insertFeature.run('Mijoz uchun bepul', 'Бесплатно для клиента', 'Free for the client',
  'Platforma mijozdan komissiya olmaydi. Arizalar uchun usta to\'laydi — demak narxni sun\'iy oshirishga sabab yo\'q.',
  'Платформа не берёт комиссию с клиента. За заявки платит мастер — значит нет причины искусственно завышать цену.',
  'The platform takes no commission from the client. Masters pay for requests — so there is no reason to inflate the price.', 'free', 2);
insertFeature.run('Tezkor — 60 soniya', 'Tezkor — 60 секунд', 'Tezkor — 60 seconds',
  'Shoshilinch chaqiruv bir vaqtning o\'zida 3–5 ta eng yaqin ustaga yuboriladi. Kim birinchi qabul qilsa — o\'sha keladi.',
  'Срочный вызов уходит одновременно 3–5 ближайшим мастерам. Кто первый принял — тот и приезжает.',
  'An urgent call goes to 3–5 nearest masters at once. Whoever accepts first is the one who comes.', 'zap', 3);
insertFeature.run('5 xil ariza turi', '5 типов заявок', '5 request types',
  'Mayda ish, tezkor chaqiruv, katta loyiha, masofaviy maslahat va o\'z ustangizni qayta chaqirish.',
  'Мелкая работа, срочный вызов, крупный проект, дистанционная консультация и повторный вызов своего мастера.',
  'Small job, urgent call, large project, remote consultation and calling your own master again.', 'requests', 4);
insertFeature.run('Faqat haqiqiy sharhlar', 'Только реальные отзывы', 'Only real reviews',
  'Baho qoldirish faqat bajarilgan buyurtmadan keyin mumkin. Sotib olinadigan reyting yo\'q.',
  'Оставить оценку можно только после выполненного заказа. Рейтинг нельзя купить.',
  'A rating can only be left after a completed order. Ratings cannot be bought.', 'star', 5);
insertFeature.run('Nizolarni hal qilish', 'Разбор спорных ситуаций', 'Dispute resolution',
  'Usta chiqmadimi yoki ish sifatsizmi — qo\'llab-quvvatlash xizmati aralashadi va masalani hal qiladi.',
  'Мастер не вышел на связь или работа сделана плохо — подключается служба поддержки и решает вопрос.',
  'If the master went silent or the work is poor — support steps in and resolves the issue.', 'support', 6);

// Seed testimonials
db.prepare('DELETE FROM testimonials').run();
const insertTest = db.prepare('INSERT INTO testimonials (client_name, master_name, rating, review_count, comment_uz, comment_ru, comment_en, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
// Usta ismlari ataylab qisqartirilgan (shaxsiy ma'lumotni oshkor qilmaslik uchun),
// sharh soni ko'rsatilmaydi — 0 bo'lsa frontend uni chizmaydi.
insertTest.run('Sevara', 'Arsen P. · Santexnika', 5, 0,
  'Usta juda yaxshi. Tez keldi, ishni sifatli qildi. Tavsiya qilaman!',
  'Мастер очень хороший. Приехал быстро, работу сделал качественно. Рекомендую!',
  'A really good master. Came quickly and did quality work. Recommended!', '150 000 so\'m');
insertTest.run('Ilhom', 'Xasan I. · Santexnika', 5, 0,
  'Dush kabinasini ta\'mirlab berdi. Narx oldindan kelishildi, qo\'shimcha to\'lov bo\'lmadi.',
  'Отремонтировал душевую кабину. Цену согласовали заранее, доплат не было.',
  'He repaired the shower cabin. The price was agreed in advance, with no extra charges.', '200 000 so\'m');
insertTest.run('Ezoza', 'Aider A. · Elektrika', 5, 0,
  'Kechqurun svet o\'chdi, Tezkor orqali chaqirdim — bir soatga qolmay usta keldi.',
  'Вечером пропал свет, вызвала через Tezkor — мастер приехал меньше чем за час.',
  'The power went out in the evening; I used Tezkor — the master arrived in under an hour.', '170 000 so\'m');

// Seed FAQ
db.prepare('DELETE FROM faq').run();
const insertFaq = db.prepare('INSERT INTO faq (question_uz, question_ru, question_en, answer_uz, answer_ru, answer_en, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
insertFaq.run(
  'Mijoz uchun bu qancha turadi?',
  'Сколько это стоит для клиента?',
  'How much does it cost for the client?',
  'Platformadan foydalanish mijoz uchun mutlaqo bepul. Siz faqat ustaning ishi uchun to\'laysiz — narx ish boshlanishidan oldin kelishiladi. Platforma arizalar uchun ustadan haq oladi.',
  'Пользование платформой для клиента полностью бесплатно. Вы платите только за работу мастера — цена согласуется до начала работ. Платформа берёт плату с мастера за заявки.',
  'Using the platform is completely free for the client. You only pay for the master\'s work — the price is agreed before work begins. The platform charges masters for requests.',
  1
);
insertFaq.run(
  'Ustalar qanday tekshiriladi?',
  'Как проверяются мастера?',
  'How are masters verified?',
  'Har bir usta ro\'yxatdan o\'tishda myID — davlat identifikatsiya tizimi orqali shaxsini tasdiqlaydi. Bundan tashqari profil, ish fotolari va mijozlar sharhlari mavjud.',
  'Каждый мастер при регистрации подтверждает личность через myID — государственную систему идентификации. Дополнительно есть профиль, фото работ и отзывы клиентов.',
  'During registration every master confirms their identity through myID — the state identification system. In addition there is a profile, work photos and client reviews.',
  2
);
insertFaq.run(
  'Tezkor arizaga qancha vaqtda javob keladi?',
  'Как быстро отвечают на срочную заявку?',
  'How quickly is an urgent request answered?',
  'Shoshilinch ariza bir vaqtning o\'zida 3–5 ta eng yaqin ustaga yuboriladi, qabul qilish oynasi — 60 soniya. Agar hech kim qabul qilmasa, tizim keyingi ustalar guruhiga yuboradi.',
  'Срочная заявка уходит одновременно 3–5 ближайшим мастерам, окно принятия — 60 секунд. Если никто не принял, система отправляет её следующей группе мастеров.',
  'An urgent request goes to the 3–5 nearest masters at once; the acceptance window is 60 seconds. If nobody accepts, the system passes it to the next group of masters.',
  3
);
insertFaq.run(
  'Agar usta kelmasa nima bo\'ladi?',
  'Что если мастер не приехал?',
  'What if the master doesn\'t show up?',
  'Ilovadan qo\'llab-quvvatlash xizmatiga murojaat qiling. Ariza tarixi va yozishmalar tizimda saqlanadi — biz vaziyatni ko\'rib chiqamiz va boshqa ustani topishga yordam beramiz.',
  'Обратитесь в поддержку прямо из приложения. История заявки и переписка сохраняются в системе — мы разберём ситуацию и поможем найти другого мастера.',
  'Contact support directly from the app. The request history and chat are stored in the system — we will review the situation and help you find another master.',
  4
);
insertFaq.run(
  'Ish sifatsiz bajarilsa-chi?',
  'А если работа сделана плохо?',
  'What if the work is done poorly?',
  'Nizo ochish mumkin. Qo\'llab-quvvatlash xizmati ariza tafsilotlari, yozishmalar va fotolarni ko\'rib chiqadi. Ustaning reytingi va platformadagi maqomi ham hisobga olinadi.',
  'Можно открыть спор. Служба поддержки изучит детали заявки, переписку и фотографии. Учитывается также рейтинг мастера и его статус на платформе.',
  'You can open a dispute. Support will review the request details, the chat and the photos. The master\'s rating and status on the platform are also taken into account.',
  5
);
// ⚠️ TASDIQLASH KERAK — TZ dagi O6-savol (to'lov sxemasi). Matn neytral yozilgan.
insertFaq.run(
  'To\'lov qanday amalga oshiriladi?',
  'Как происходит оплата?',
  'How does payment work?',
  'To\'lovni ustaning o\'ziga bevosita amalga oshirasiz. Summa ish boshlanishidan oldin kelishiladi va ilovada qayd etiladi — shuning uchun keyin qo\'shimcha to\'lov paydo bo\'lmaydi.',
  'Оплату вы производите напрямую мастеру. Сумма согласуется до начала работ и фиксируется в приложении — поэтому доплат по факту не возникает.',
  'You pay the master directly. The amount is agreed before work starts and recorded in the app — so no surprise charges appear afterwards.',
  6
);
// ⚠️ TASDIQLASH KERAK — TZ dagi O5-savol (qamrov). Matn neytral yozilgan.
insertFaq.run(
  'Qaysi shaharlarda ishlaydi?',
  'В каких городах работает?',
  'Which cities do you operate in?',
  'Hozircha Toshkent shahri va uning atrofida ishlaymiz. Ustalar tarmog\'i kengaygani sari yangi shaharlar qo\'shiladi — yangiliklarni ilovada va Telegram kanalimizda e\'lon qilamiz.',
  'Сейчас мы работаем в Ташкенте и пригородах. По мере роста сети мастеров будут добавляться новые города — анонсы публикуем в приложении и нашем Telegram-канале.',
  'Right now we operate in Tashkent and the surrounding area. New cities will be added as the network of masters grows — announcements appear in the app and our Telegram channel.',
  7
);
insertFaq.run(
  'O\'sha ustani qayta chaqirsam bo\'ladimi?',
  'Можно вызвать того же мастера повторно?',
  'Can I call the same master again?',
  'Ha. «Qayta chaqirish» ariza turi aynan shu uchun. Ustani saqlab qo\'ying va keyingi safar to\'g\'ridan-to\'g\'ri unga murojaat qiling — qayta tanlash va tushuntirish shart emas.',
  'Да. Для этого есть отдельный тип заявки «Повторный вызов». Сохраните мастера и в следующий раз обращайтесь напрямую — не нужно заново выбирать и объяснять.',
  'Yes. That is exactly what the "Repeat call" request type is for. Save the master and next time reach out directly — no need to choose and explain again.',
  8
);
insertFaq.run(
  'Ro\'yxatdan o\'tish bepulmi?',
  'Регистрация бесплатная?',
  'Is registration free?',
  'Ha, mijoz uchun ro\'yxatdan o\'tish va arizalar qoldirish bepul. Obuna to\'lovi yoki yashirin komissiyalar yo\'q.',
  'Да, для клиента регистрация и подача заявок бесплатны. Нет подписки и скрытых комиссий.',
  'Yes, registration and submitting requests are free for clients. There is no subscription and no hidden fees.',
  9
);
insertFaq.run(
  'Usta bo\'lib qanday ro\'yxatdan o\'taman?',
  'Как зарегистрироваться мастером?',
  'How do I register as a master?',
  'UstaHub Pro ilovasini yuklab oling, myID orqali shaxsingizni tasdiqlang va profilni to\'ldiring. Batafsil — ustalar uchun sahifada.',
  'Скачайте приложение UstaHub Pro, подтвердите личность через myID и заполните профиль. Подробнее — на странице для мастеров.',
  'Download the UstaHub Pro app, confirm your identity through myID and fill in your profile. More details on the page for masters.',
  10
);

// Seed settings
db.prepare('DELETE FROM settings').run();
const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
insertSetting.run('site_name', 'UstaHub');
insertSetting.run('phone', '+998 (99) 783 01 23');
insertSetting.run('email', 'company@ustahub.net');
insertSetting.run('address_uz', 'Toshkent shahri, Chilonzor tumani');
insertSetting.run('address_ru', 'г. Ташкент, Чиланзарский район');
insertSetting.run('address_en', 'Tashkent city, Chilanzar district');
insertSetting.run('telegram', 'https://t.me/ustahub_net');
insertSetting.run('instagram', 'https://instagram.com/ustahub');
insertSetting.run('facebook', 'https://facebook.com/ustahub');
insertSetting.run('youtube', 'https://youtube.com/@ustahub');

// Seed app links
db.prepare('DELETE FROM app_links').run();
const insertLink = db.prepare('INSERT INTO app_links (platform, url) VALUES (?, ?)');
insertLink.run('ios', 'https://apps.apple.com/uz/app/ustahub/id6745017870');
insertLink.run('android', 'https://play.google.com/store/apps/details?id=com.asoschi.sazu_market');

console.log('Database seeded successfully!');
