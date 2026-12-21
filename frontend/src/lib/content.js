// ─────────────────────────────────────────────────────────────────────────────
// UstaHub — mijoz sahifasi kontenti (uz / ru / en)
//
// Bu fayl saytdagi BARCHA matnning yagona manbai.
// Baza (`/api/all`) dan kelgan kontent ustunlik qiladi; baza bo'sh bo'lsa yoki
// backend javob bermasa — shu yerdagi matn ishlatiladi (fallback).
// ─────────────────────────────────────────────────────────────────────────────

const L = ['uz', 'ru', 'en'];

/** Ob'ektdan tilga mos qiymatni oladi, bo'lmasa uz ga qaytadi. */
export function pick(obj, lang, field) {
  if (!obj) return '';
  return obj[`${field}_${lang}`] || obj[`${field}_uz`] || '';
}

/** `{uz, ru, en}` shaklidagi ob'ektdan tilni tanlaydi. */
export function t(dict, lang) {
  if (!dict) return '';
  return dict[lang] ?? dict.uz;
}

// ═══════════════════════════════════════════════════════════════ HEADER
export const header = {
  nav: [
    { href: '#categories',   uz: 'Xizmatlar',       ru: 'Услуги',        en: 'Services' },
    { href: '#tezkor',       uz: 'Tezkor',          ru: 'Tezkor',        en: 'Tezkor' },
    { href: '#how-it-works', uz: 'Qanday ishlaydi', ru: 'Как работает',  en: 'How it works' },
    { href: '#safety',       uz: 'Xavfsizlik',      ru: 'Безопасность',  en: 'Safety' },
    { href: '#faq',          uz: 'Savol-javob',     ru: 'Вопросы',       en: 'FAQ' },
  ],
  becomeMaster: { uz: "Usta bo'lish", ru: 'Стать мастером', en: 'Become a master' },
  becomeMasterShort: { uz: "Usta bo'lish", ru: 'Мастер', en: 'Master' },
  download: { uz: 'Yuklab olish', ru: 'Скачать', en: 'Download' },
  downloadApp: { uz: 'Ilovani yuklab olish', ru: 'Скачать приложение', en: 'Download the app' },
};

// ═══════════════════════════════════════════════════════════════ HERO
export const hero = {
  badge: {
    uz: 'myID orqali tasdiqlangan ustalar',
    ru: 'Мастера с подтверждением личности через myID',
    en: 'Masters verified through myID',
  },
  // Sarlavha uch bo'lakka bo'lingan: oddiy · ajratilgan (teal) · oddiy
  titleLead:      { uz: 'Ustani ',        ru: 'Вызовите мастера ',            en: 'Call a master ' },
  titleAccent:    { uz: 'taksi chaqirgandek', ru: 'так же просто, как такси', en: 'as easily as a taxi' },
  titleTail:      { uz: ' chaqiring',     ru: '',                              en: '' },
  subtitle: {
    uz: "Ariza qoldiring — yaqin atrofdagi tekshirilgan ustalar javob beradi. E'lonlarni titkilash, o'nta odamga qo'ng'iroq qilish va noaniqlik yo'q.",
    ru: 'Оставьте заявку — откликнутся проверенные мастера рядом с вами. Без поиска по объявлениям, без обзвона десяти человек и без неопределённости.',
    en: 'Leave a request — verified masters nearby will respond. No digging through ads, no calling ten people, no uncertainty.',
  },
  ctaPrimary:   { uz: 'Ilovani yuklab olish', ru: 'Скачать приложение', en: 'Download the app' },
  ctaSecondary: { uz: 'Bu qanday ishlaydi',   ru: 'Как это работает',   en: 'How it works' },
  trust: [
    { icon: 'id',      uz: 'myID tekshiruvi',          ru: 'Проверка через myID',   en: 'myID verification' },
    { icon: 'free',    uz: 'Mijoz uchun bepul',        ru: 'Бесплатно для клиента', en: 'Free for clients' },
    { icon: 'support', uz: "Qo'llab-quvvatlash xizmati", ru: 'Служба поддержки',    en: 'Support service' },
  ],
  cardVerified: {
    title: { uz: 'Shaxsi tasdiqlangan', ru: 'Личность подтверждена', en: 'Identity verified' },
    note:  { uz: 'myID orqali',         ru: 'через myID',            en: 'via myID' },
  },
  cardOnTheWay: {
    title: { uz: "Usta yo'lda",                       ru: 'Мастер в пути',              en: 'Master on the way' },
    note:  { uz: 'Tezkor · 48 soniyada qabul qilindi', ru: 'Tezkor · принято за 48 секунд', en: 'Tezkor · accepted in 48 s' },
  },
};

// ═══════════════════════════════════════════════════════════════ FARQ / COMPARE
export const compare = {
  eyebrow: { uz: 'Farq', ru: 'Разница', en: 'Difference' },
  title: {
    uz: "Usta izlash odatda qanday kechadi — va UstaHub'da qanday",
    ru: 'Как обычно ищут мастера — и как это работает в UstaHub',
    en: 'How finding a master usually goes — and how it works on UstaHub',
  },
  bad: {
    title: {
      uz: "E'lonlar, kanallar, tanish-bilish",
      ru: 'Объявления, каналы, знакомые',
      en: 'Ads, channels, acquaintances',
    },
    items: [
      { uz: "10 ta e'lonni ko'rib chiqasiz va o'zingiz qo'ng'iroq qilasiz", ru: 'Просматриваете 10 объявлений и обзваниваете сами',        en: 'You scroll through 10 ads and call around yourself' },
      { uz: "Usta kimligi noma'lum — hujjat tekshirilmagan",               ru: 'Кто этот мастер — неизвестно, документы никто не проверял', en: "You don't know who the master is — nobody checked their documents" },
      { uz: "«Ertaga qo'ng'iroq qilaman» — va yo'qoladi",                  ru: '«Перезвоню завтра» — и пропадает',                          en: '"I\'ll call you tomorrow" — and vanishes' },
      { uz: 'Narx oldindan noma\'lum, kelgandan keyin oshadi',             ru: 'Цена заранее неизвестна и растёт по приезде',               en: 'The price is unknown upfront and grows on arrival' },
      { uz: "Ish yomon bajarilsa — shikoyat qiladigan joy yo'q",           ru: 'Работа сделана плохо — жаловаться некуда',                  en: 'If the work is bad — there is nowhere to complain' },
    ],
  },
  good: {
    title: { uz: 'UstaHub', ru: 'UstaHub', en: 'UstaHub' },
    items: [
      { uz: "Bitta ariza — ustalar o'zi javob beradi",              ru: 'Одна заявка — мастера откликаются сами',              en: 'One request — masters respond themselves' },
      { uz: 'Har bir ustaning shaxsi myID orqali tasdiqlangan',     ru: 'Личность каждого мастера подтверждена через myID',    en: "Every master's identity is verified through myID" },
      { uz: 'Tezkor: bir vaqtda 3–5 ta yaqin ustaga, 60 soniya',    ru: 'Tezkor: одновременно 3–5 ближайшим мастерам, 60 секунд', en: 'Tezkor: to 3–5 nearby masters at once, 60 seconds' },
      { uz: 'Narx ish boshlanishidan oldin kelishiladi',            ru: 'Цена согласуется до начала работ',                    en: 'The price is agreed before work starts' },
      { uz: "Qo'llab-quvvatlash xizmati va nizolarni hal qilish",   ru: 'Служба поддержки и разбор спорных ситуаций',          en: 'Support service and dispute resolution' },
    ],
  },
};

// ═══════════════════════════════════════════════════════════════ KATEGORIYALAR
export const categories = {
  badge:    { uz: 'Kategoriyalar', ru: 'Категории', en: 'Categories' },
  title:    { uz: 'Sizga qanday usta kerak?', ru: 'Какой мастер вам нужен?', en: 'What kind of master do you need?' },
  subtitle: {
    uz: "Kategoriyani tanlang — ichida narxlar, xizmatlar ro'yxati va tayyor ustalar.",
    ru: 'Выберите категорию — внутри цены, список услуг и доступные мастера.',
    en: 'Pick a category — inside you will find prices, a list of services and available masters.',
  },
  serviceWord: { uz: 'xizmat', ru: 'услуг', en: 'services' },
  // Baza bo'sh bo'lsa ishlatiladigan zaxira ro'yxat (seed.js bilan bir xil)
  fallback: [
    { icon: 'building', name_uz: "Qurilish va ta'mirlash", name_ru: 'Строительство и ремонт', name_en: 'Construction & repair',
      subcategories: [
        { name_uz: 'Santexnik',     name_ru: 'Сантехник',          name_en: 'Plumber' },
        { name_uz: 'Elektrik',      name_ru: 'Электрик',           name_en: 'Electrician' },
        { name_uz: "Bo'yoqchi",     name_ru: 'Маляр',              name_en: 'Painter' },
        { name_uz: 'Plastik oyna',  name_ru: 'Пластиковые окна',   name_en: 'PVC windows' },
      ] },
    { icon: 'car', name_uz: 'Avto xizmatlar', name_ru: 'Авто услуги', name_en: 'Auto services',
      subcategories: [
        { name_uz: 'Avtoelektrik',   name_ru: 'Автоэлектрик',       name_en: 'Auto electrician' },
        { name_uz: 'Shina xizmati',  name_ru: 'Шиномонтаж',         name_en: 'Tyre service' },
        { name_uz: "Yo'lda yordam",  name_ru: 'Помощь на дороге',   name_en: 'Roadside assistance' },
      ] },
    { icon: 'wrench', name_uz: "Texnikani ta'mirlash", name_ru: 'Ремонт техники', name_en: 'Appliance repair',
      subcategories: [
        { name_uz: 'Kir yuvish mashinasi', name_ru: 'Стиральная машина', name_en: 'Washing machine' },
        { name_uz: 'Muzlatgich',           name_ru: 'Холодильник',       name_en: 'Refrigerator' },
        { name_uz: 'Konditsioner',         name_ru: 'Кондиционер',       name_en: 'Air conditioner' },
      ] },
    { icon: 'home', name_uz: 'Maishiy xizmatlar', name_ru: 'Бытовые услуги', name_en: 'Household services',
      subcategories: [
        { name_uz: 'Tozalash',      name_ru: 'Уборка',        name_en: 'Cleaning' },
        { name_uz: "Ko'chish",      name_ru: 'Переезд',       name_en: 'Moving' },
        { name_uz: 'Soatlik usta',  name_ru: 'Мастер на час', name_en: 'Handyman by the hour' },
      ] },
    { icon: 'book', name_uz: "Ta'lim va kurslar", name_ru: 'Обучение и курсы', name_en: 'Education & courses',
      subcategories: [
        { name_uz: 'Repetitor',     name_ru: 'Репетитор',        name_en: 'Tutor' },
        { name_uz: 'Til kurslari',  name_ru: 'Языковые курсы',   name_en: 'Language courses' },
        { name_uz: 'Musiqa',        name_ru: 'Музыка',           name_en: 'Music' },
      ] },
    { icon: 'sparkles', name_uz: "Go'zallik va salomatlik", name_ru: 'Красота и здоровье', name_en: 'Beauty & health',
      subcategories: [
        { name_uz: 'Sartarosh', name_ru: 'Парикмахер', name_en: 'Barber' },
        { name_uz: 'Manikyur',  name_ru: 'Маникюр',    name_en: 'Manicure' },
        { name_uz: 'Massaj',    name_ru: 'Массаж',     name_en: 'Massage' },
      ] },
    { icon: 'megaphone', name_uz: 'Reklama va marketing', name_ru: 'Реклама и маркетинг', name_en: 'Advertising & marketing',
      subcategories: [
        { name_uz: 'Dizayner',  name_ru: 'Дизайнер',   name_en: 'Designer' },
        { name_uz: 'SMM',       name_ru: 'SMM',        name_en: 'SMM' },
        { name_uz: 'Videograf', name_ru: 'Видеограф',  name_en: 'Videographer' },
      ] },
    { icon: 'scale', name_uz: 'Yuristlar va moliya', name_ru: 'Юристы и финансы', name_en: 'Legal & finance',
      subcategories: [
        { name_uz: 'Yurist',           name_ru: 'Юрист',                   name_en: 'Lawyer' },
        { name_uz: 'Buxgalter',        name_ru: 'Бухгалтер',               name_en: 'Accountant' },
        { name_uz: 'Soliq maslahati',  name_ru: 'Налоговая консультация',  name_en: 'Tax consulting' },
      ] },
  ],
};

// ═══════════════════════════════════════════════════════════════ TEZKOR
export const tezkor = {
  eyebrow: { uz: 'Tezkor xizmat', ru: 'Tezkor — срочный вызов', en: 'Tezkor — urgent call' },
  titleLead:   { uz: 'Suv oqyaptimi? Svet yo\'qmi? ', ru: 'Прорвало трубу? Нет света? ', en: 'Pipe burst? No power? ' },
  titleAccent: { uz: '60 soniyada javob.',            ru: 'Ответ за 60 секунд.',         en: 'An answer in 60 seconds.' },
  text: {
    uz: "Shoshilinch ariza bir vaqtning o'zida yoningizdagi 3–5 ta ustaga yuboriladi. Birinchi qabul qilgan usta siz tomon yo'lga chiqadi. Siz hech kimga qo'ng'iroq qilmaysiz va hech kimni kutmaysiz.",
    ru: 'Срочная заявка одновременно уходит 3–5 мастерам рядом с вами. Первый принявший выезжает к вам. Вам не нужно никому звонить и никого ждать.',
    en: 'An urgent request goes to 3–5 masters near you at the same time. The first to accept heads your way. You call no one and wait for no one.',
  },
  tags: [
    { icon: 'water',   uz: 'Suv',               ru: 'Вода',           en: 'Water' },
    { icon: 'power',   uz: 'Svet',              ru: 'Электрика',      en: 'Electricity' },
    { icon: 'heating', uz: 'Isitish',           ru: 'Отопление',      en: 'Heating' },
    { icon: 'lock',    uz: 'Eshik qulfi',       ru: 'Дверной замок',  en: 'Door lock' },
    { icon: 'repair',  uz: "Shoshilinch ta'mir", ru: 'Срочный ремонт', en: 'Urgent repair' },
  ],
  steps: [
    { value: '1',   uz: "ta ariza — qo'ng'iroqlar yo'q",      ru: 'заявка — без обзвона',            en: 'request — no phone calls' },
    { value: '3–5', uz: 'ta eng yaqin ustaga bir vaqtda',      ru: 'ближайших мастера одновременно',  en: 'nearest masters at once' },
    { value: '60',  uz: 'soniya — qabul qilish oynasi',        ru: 'секунд — окно принятия',          en: 'seconds — acceptance window' },
  ],
  cta: { uz: 'Tezkor qanday ishlaydi', ru: 'Как работает Tezkor', en: 'How Tezkor works' },
  timerLabel: { uz: 'qoldi', ru: 'осталось', en: 'left' },
  masters: [
    { name: 'Arsen P.',   dist: '1.2 km' },
    { name: 'Xasan I.',   dist: '1.8 km' },
    { name: 'Nurillo U.', dist: '2.1 km' },
    { name: "G'ayrat B.", dist: '2.6 km' },
    { name: 'Aider A.',   dist: '3.0 km' },
  ],
};

// ═══════════════════════════════════════════════════════════════ QANDAY ISHLAYDI
export const howItWorks = {
  badge: { uz: 'Jarayon', ru: 'Процесс', en: 'Process' },
  title: {
    uz: "To'rt qadam — va usta yo'lda",
    ru: 'Четыре шага — и мастер в пути',
    en: 'Four steps — and the master is on the way',
  },
  subtitle: { uz: '', ru: '', en: '' },
  note: {
    uz: "Tezkor arizalarda 2 va 3-qadam avtomatik: tizim eng yaqin ustani o'zi topadi va biriktiradi.",
    ru: 'В срочных заявках шаги 2 и 3 автоматические: система сама находит и назначает ближайшего мастера.',
    en: 'For Tezkor requests, steps 2 and 3 are automatic: the system finds and assigns the nearest master itself.',
  },
  fallback: [
    { step_number: 1, icon: 'search',
      title_uz: 'Arizani qoldiring', title_ru: 'Оставьте заявку', title_en: 'Leave a request',
      description_uz: 'Xizmat turini tanlang va vazifani qisqacha tasvirlab bering. Bir daqiqa vaqt oladi.',
      description_ru: 'Выберите тип услуги и коротко опишите задачу. Занимает одну минуту.',
      description_en: 'Choose the service type and briefly describe the task. It takes one minute.' },
    { step_number: 2, icon: 'user-check',
      title_uz: 'Ustalar javob beradi', title_ru: 'Мастера откликаются', title_en: 'Masters respond',
      description_uz: "Yaqin atrofdagi tekshirilgan ustalar arizangizni ko'radi va o'z taklifini yozadi.",
      description_ru: 'Проверенные мастера рядом видят вашу заявку и присылают своё предложение.',
      description_en: 'Verified masters nearby see your request and send you their offer.' },
    { step_number: 3, icon: 'calendar',
      title_uz: 'Ustani tanlang', title_ru: 'Выберите мастера', title_en: 'Choose a master',
      description_uz: 'Reyting, ish fotolari va narxni solishtiring. Yakuniy tanlov — siznikida.',
      description_ru: 'Сравните рейтинг, фото работ и цену. Финальный выбор — за вами.',
      description_en: 'Compare ratings, work photos and prices. The final choice is yours.' },
    { step_number: 4, icon: 'star',
      title_uz: 'Ish va baho', title_ru: 'Работа и оценка', title_en: 'Work and rating',
      description_uz: "Usta keladi va ishni bajaradi. To'lovni bevosita qilasiz va sharh qoldirasiz.",
      description_ru: 'Мастер приезжает и выполняет работу. Оплачиваете напрямую и оставляете отзыв.',
      description_en: 'The master arrives and does the work. You pay directly and leave a review.' },
  ],
};

// ═══════════════════════════════════════════════════════════════ NEGA USTAHUB
export const features = {
  badge:    { uz: 'Afzalliklar', ru: 'Преимущества', en: 'Advantages' },
  title:    { uz: 'Nega aynan UstaHub', ru: 'Почему именно UstaHub', en: 'Why UstaHub' },
  subtitle: {
    uz: "Va'da emas — mexanika. Har bir band ortida aniq tizim turadi.",
    ru: 'Не обещания, а механика. За каждым пунктом стоит конкретная система.',
    en: 'Not promises — mechanics. Behind every point there is a concrete system.',
  },
  fallback: [
    { icon: 'myid',
      title_uz: 'myID orqali tasdiqlangan', title_ru: 'Подтверждение через myID', title_en: 'Verified through myID',
      description_uz: 'Har bir ustaning shaxsi davlat myID tizimi orqali tekshiriladi. Siz uyingizga kim kelayotganini aniq bilasiz.',
      description_ru: 'Личность каждого мастера проверяется через государственную систему myID. Вы точно знаете, кто приходит к вам домой.',
      description_en: "Every master's identity is checked through the state myID system. You know exactly who is coming to your home." },
    { icon: 'free',
      title_uz: 'Mijoz uchun bepul', title_ru: 'Бесплатно для клиента', title_en: 'Free for the client',
      description_uz: "Platforma mijozdan komissiya olmaydi. Arizalar uchun usta to'laydi — demak narxni sun'iy oshirishga sabab yo'q.",
      description_ru: 'Платформа не берёт комиссию с клиента. За заявки платит мастер — значит нет причины искусственно завышать цену.',
      description_en: 'The platform takes no commission from the client. Masters pay for requests — so there is no reason to inflate the price.' },
    { icon: 'zap',
      title_uz: 'Tezkor — 60 soniya', title_ru: 'Tezkor — 60 секунд', title_en: 'Tezkor — 60 seconds',
      description_uz: "Shoshilinch chaqiruv bir vaqtning o'zida 3–5 ta eng yaqin ustaga yuboriladi. Kim birinchi qabul qilsa — o'sha keladi.",
      description_ru: 'Срочный вызов уходит одновременно 3–5 ближайшим мастерам. Кто первый принял — тот и приезжает.',
      description_en: 'An urgent call goes to 3–5 nearest masters at once. Whoever accepts first is the one who comes.' },
    { icon: 'requests',
      title_uz: '5 xil ariza turi', title_ru: '5 типов заявок', title_en: '5 request types',
      description_uz: "Mayda ish, tezkor chaqiruv, katta loyiha, masofaviy maslahat va o'z ustangizni qayta chaqirish.",
      description_ru: 'Мелкая работа, срочный вызов, крупный проект, дистанционная консультация и повторный вызов своего мастера.',
      description_en: 'Small job, urgent call, large project, remote consultation and calling your own master again.' },
    { icon: 'star',
      title_uz: 'Faqat haqiqiy sharhlar', title_ru: 'Только реальные отзывы', title_en: 'Only real reviews',
      description_uz: "Baho qoldirish faqat bajarilgan buyurtmadan keyin mumkin. Sotib olinadigan reyting yo'q.",
      description_ru: 'Оставить оценку можно только после выполненного заказа. Рейтинг нельзя купить.',
      description_en: 'A rating can only be left after a completed order. Ratings cannot be bought.' },
    { icon: 'support',
      title_uz: 'Nizolarni hal qilish', title_ru: 'Разбор спорных ситуаций', title_en: 'Dispute resolution',
      description_uz: "Usta chiqmadimi yoki ish sifatsizmi — qo'llab-quvvatlash xizmati aralashadi va masalani hal qiladi.",
      description_ru: 'Мастер не вышел на связь или работа сделана плохо — подключается служба поддержки и решает вопрос.',
      description_en: 'If the master went silent or the work is poor — support steps in and resolves the issue.' },
  ],
};

// ═══════════════════════════════════════════════════════════════ ARIZA TURLARI
export const requestTypes = {
  badge: { uz: 'Ariza turlari', ru: 'Типы заявок', en: 'Request types' },
  title: {
    uz: "Har bir vaziyat uchun — o'z formati",
    ru: 'Для каждой ситуации — свой формат',
    en: 'Every situation has its own format',
  },
  subtitle: {
    uz: "Bitta umumiy tugma emas. Vazifangizga mos ariza turini tanlaysiz — va tizim uni to'g'ri ustalarga yo'naltiradi.",
    ru: 'Не одна общая кнопка. Вы выбираете тип заявки под свою задачу — и система направляет её нужным мастерам.',
    en: 'Not one generic button. You pick the request type that fits your task — and the system routes it to the right masters.',
  },
  examplesLabel: { uz: 'Misollar', ru: 'Примеры', en: 'Examples' },
  items: [
    {
      key: 'small',
      tab:   { uz: 'Mayda ishlar', ru: 'Мелкие работы', en: 'Small jobs' },
      title: { uz: 'Mayda ishlar', ru: 'Мелкие работы', en: 'Small jobs' },
      when: {
        uz: 'Bir necha o\'n daqiqalik kichik maishiy vazifa. Usta keladi, qiladi va ketadi.',
        ru: 'Небольшая бытовая задача на 30–60 минут. Мастер приехал, сделал, уехал.',
        en: 'A small household task of 30–60 minutes. The master arrives, does it, and leaves.',
      },
      examples: {
        uz: "Javon osish · Smesitelni almashtirish · Rozetka o'rnatish · Eshik qulfini sozlash",
        ru: 'Повесить полку · Заменить смеситель · Установить розетку · Отрегулировать замок',
        en: 'Hang a shelf · Replace a mixer tap · Install a socket · Adjust a door lock',
      },
      cta:      { uz: 'Ustani chaqirish', ru: 'Вызвать мастера', en: 'Call a master' },
      visTitle: { uz: '1 tashrif', ru: '1 визит', en: '1 visit' },
      visNote:  { uz: "Odatda o'sha kuni", ru: 'Обычно в тот же день', en: 'Usually the same day' },
    },
    {
      key: 'tezkor',
      tab:   { uz: 'Tezkor', ru: 'Tezkor', en: 'Tezkor' },
      title: { uz: 'Tezkor chaqiruv', ru: 'Срочный вызов', en: 'Urgent call' },
      when: {
        uz: 'Shoshilinch, hoziroq. Ariza bir vaqtda 3–5 ta yaqin ustaga ketadi, qabul qilish oynasi — 60 soniya.',
        ru: 'Срочно, прямо сейчас. Заявка уходит одновременно 3–5 ближайшим мастерам, окно принятия — 60 секунд.',
        en: 'Urgent, right now. The request goes to 3–5 nearby masters at once; the acceptance window is 60 seconds.',
      },
      examples: {
        uz: 'Quvur yorildi · Qisqa tutashuv · Eshik qulfi tiqilib qoldi · Isitish ishlamayapti',
        ru: 'Прорвало трубу · Короткое замыкание · Заклинил замок · Не работает отопление',
        en: 'Burst pipe · Short circuit · Jammed lock · Heating not working',
      },
      cta:      { uz: 'Tezkor usta chaqirish', ru: 'Срочно вызвать мастера', en: 'Call a master urgently' },
      visTitle: { uz: '60 soniya', ru: '60 секунд', en: '60 seconds' },
      visNote:  { uz: 'Qabul qilish oynasi', ru: 'Окно принятия', en: 'Acceptance window' },
    },
    {
      key: 'big',
      tab:   { uz: 'Katta buyurtma', ru: 'Крупный заказ', en: 'Large order' },
      title: { uz: 'Katta buyurtma', ru: 'Крупный заказ', en: 'Large order' },
      when: {
        uz: 'Hajmli loyiha. Bir nechta ustadan taklif va smeta olasiz, keyin taqqoslab tanlaysiz.',
        ru: 'Объёмный проект. Получаете предложения и сметы от нескольких мастеров, затем сравниваете и выбираете.',
        en: 'A large project. You receive offers and estimates from several masters, then compare and choose.',
      },
      examples: {
        uz: "Sanuzel ta'miri · Tarang shift · Fasad ishlari · Kvartira ta'miri",
        ru: 'Ремонт санузла · Натяжные потолки · Фасадные работы · Ремонт квартиры',
        en: 'Bathroom renovation · Stretch ceilings · Facade work · Apartment renovation',
      },
      cta:      { uz: 'Taklif olish', ru: 'Получить предложения', en: 'Get offers' },
      visTitle: { uz: 'Bir nechta taklif', ru: 'Несколько предложений', en: 'Several offers' },
      visNote:  { uz: 'Smeta bilan solishtiring', ru: 'Сравните со сметой', en: 'Compare with estimates' },
    },
    {
      key: 'remote',
      tab:   { uz: 'Masofaviy', ru: 'Дистанционно', en: 'Remote' },
      title: { uz: 'Masofaviy maslahat', ru: 'Дистанционная консультация', en: 'Remote consultation' },
      when: {
        uz: 'Chiqishsiz maslahat — telefon yoki video orqali. Uchrashuvga vaqt sarflamaysiz.',
        ru: 'Консультация без выезда — по телефону или видео. Не тратите время на встречу.',
        en: 'Advice without a visit — by phone or video. You spend no time on meetings.',
      },
      examples: {
        uz: 'Yurist maslahati · Buxgalter · Dizayner · Soliq savollari',
        ru: 'Консультация юриста · Бухгалтер · Дизайнер · Налоговые вопросы',
        en: 'Legal advice · Accountant · Designer · Tax questions',
      },
      cta:      { uz: 'Maslahat olish', ru: 'Получить консультацию', en: 'Get a consultation' },
      visTitle: { uz: 'Chiqishsiz', ru: 'Без выезда', en: 'No visit needed' },
      visNote:  { uz: 'Telefon yoki video', ru: 'Телефон или видео', en: 'Phone or video' },
    },
    {
      key: 'repeat',
      tab:   { uz: 'Qayta chaqirish', ru: 'Повторный вызов', en: 'Repeat call' },
      title: { uz: 'Qayta chaqirish', ru: 'Повторный вызов', en: 'Repeat call' },
      when: {
        uz: "Avval ishlagan ustangizni to'g'ridan-to'g'ri chaqirasiz. Qaytadan tanlash va tushuntirish shart emas.",
        ru: 'Вызываете напрямую мастера, с которым уже работали. Не нужно заново выбирать и объяснять.',
        en: 'You directly call the master you already worked with. No need to choose and explain again.',
      },
      examples: {
        uz: "O'sha elektrik yangi vazifaga · Har oylik tozalash · Doimiy repetitor",
        ru: 'Тот же электрик на новую задачу · Ежемесячная уборка · Постоянный репетитор',
        en: 'The same electrician for a new task · Monthly cleaning · A regular tutor',
      },
      cta:      { uz: 'Qayta chaqirish', ru: 'Вызвать снова', en: 'Call again' },
      visTitle: { uz: "O'z ustangiz", ru: 'Ваш мастер', en: 'Your own master' },
      visNote:  { uz: 'Tanlashga vaqt ketmaydi', ru: 'Не тратите время на выбор', en: 'No time spent choosing' },
    },
  ],
};

// ═══════════════════════════════════════════════════════════════ XAVFSIZLIK
export const safety = {
  badge: { uz: 'Xavfsizlik', ru: 'Безопасность', en: 'Safety' },
  title: {
    uz: 'Nima uchun uyingizga begona odamni kiritish xavfsiz',
    ru: 'Почему безопасно впустить мастера в свой дом',
    en: 'Why it is safe to let a master into your home',
  },
  items: [
    { icon: 'id',
      title: { uz: 'Shaxsni tasdiqlash', ru: 'Подтверждение личности', en: 'Identity verification' },
      text:  { uz: "Ro'yxatdan o'tish myID orqali. Ismi va pasport ma'lumotlari tekshirilgan.",
               ru: 'Регистрация через myID. Имя и паспортные данные проверены.',
               en: 'Registration through myID. Name and passport details are verified.' } },
    { icon: 'star',
      title: { uz: 'Haqiqiy reyting', ru: 'Реальный рейтинг', en: 'Real ratings' },
      text:  { uz: "Baho faqat bajarilgan buyurtmadan keyin qo'yiladi — sotib olib bo'lmaydi.",
               ru: 'Оценка ставится только после выполненного заказа — её нельзя купить.',
               en: 'A rating is given only after a completed order — it cannot be bought.' } },
    { icon: 'price',
      title: { uz: 'Narx oldindan', ru: 'Цена заранее', en: 'Price upfront' },
      text:  { uz: 'Ish boshlanishidan oldin narx kelishiladi va ilovada qayd etiladi.',
               ru: 'Цена согласуется до начала работ и фиксируется в приложении.',
               en: 'The price is agreed before work starts and recorded in the app.' } },
    { icon: 'support',
      title: { uz: "Nizo bo'lsa", ru: 'Если возник спор', en: 'If a dispute arises' },
      text:  { uz: "Qo'llab-quvvatlash xizmati yozishmalarni ko'radi va masalani hal qilishga yordam beradi.",
               ru: 'Служба поддержки видит переписку и помогает решить вопрос.',
               en: 'Support can see the correspondence and helps resolve the issue.' } },
  ],
  cta: { uz: 'Kafolat qanday ishlaydi', ru: 'Как работает гарантия', en: 'How the guarantee works' },
};

// ═══════════════════════════════════════════════════════════════ SHARHLAR
export const testimonials = {
  badge:    { uz: 'Sharhlar', ru: 'Отзывы', en: 'Reviews' },
  title:    { uz: 'Bajarilgan buyurtmalardan', ru: 'Из выполненных заказов', en: 'From completed orders' },
  subtitle: { uz: '', ru: '', en: '' },
  masterWord: { uz: 'Usta:', ru: 'Мастер:', en: 'Master:' },
  note: {
    uz: "Narxlar misol tariqasida keltirilgan va ishning hajmiga bog'liq. Yakuniy narx usta bilan kelishiladi.",
    ru: 'Цены приведены для примера и зависят от объёма работ. Финальная цена согласуется с мастером.',
    en: 'Prices are shown as examples and depend on the scope of work. The final price is agreed with the master.',
  },
  fallback: [
    { client_name: 'Sevara', master_name: 'Arsen P. · Santexnika', rating: 5, review_count: 0, price: "150 000 so'm",
      comment_uz: 'Usta juda yaxshi. Tez keldi, ishni sifatli qildi. Tavsiya qilaman!',
      comment_ru: 'Мастер очень хороший. Приехал быстро, работу сделал качественно. Рекомендую!',
      comment_en: 'A really good master. Came quickly and did quality work. Recommended!' },
    { client_name: 'Ilhom', master_name: 'Xasan I. · Santexnika', rating: 5, review_count: 0, price: "200 000 so'm",
      comment_uz: "Dush kabinasini ta'mirlab berdi. Narx oldindan kelishildi, qo'shimcha to'lov bo'lmadi.",
      comment_ru: 'Отремонтировал душевую кабину. Цену согласовали заранее, доплат не было.',
      comment_en: 'He repaired the shower cabin. The price was agreed in advance, with no extra charges.' },
    { client_name: 'Ezoza', master_name: 'Aider A. · Elektrika', rating: 5, review_count: 0, price: "170 000 so'm",
      comment_uz: "Kechqurun svet o'chdi, Tezkor orqali chaqirdim — bir soatga qolmay usta keldi.",
      comment_ru: 'Вечером пропал свет, вызвала через Tezkor — мастер приехал меньше чем за час.',
      comment_en: 'The power went out in the evening; I used Tezkor — the master arrived in under an hour.' },
  ],
};

// ═══════════════════════════════════════════════════════════════ ILOVA
export const appSection = {
  badge:    { uz: 'Mobil ilova', ru: 'Мобильное приложение', en: 'Mobile app' },
  title:    { uz: "Usta cho'ntagingizda", ru: 'Мастер — в кармане', en: 'A master in your pocket' },
  subtitle: {
    uz: 'Ariza qoldiring, ustaning javobini kuting, yozishing va baho qoldiring — hammasi bitta ilovada.',
    ru: 'Оставить заявку, дождаться отклика, переписаться и оценить работу — всё в одном приложении.',
    en: 'Leave a request, wait for a response, chat and rate the work — all in one app.',
  },
  benefits: [
    { icon: 'zap',    uz: 'Tezkor chaqiruv — 60 soniyada javob', ru: 'Срочный вызов — ответ за 60 секунд',       en: 'Urgent call — an answer in 60 seconds' },
    { icon: 'bell',   uz: 'Real vaqtda bildirishnomalar',        ru: 'Уведомления в реальном времени',            en: 'Real-time notifications' },
    { icon: 'chat',   uz: 'Usta bilan ilova ichida yozishuv',    ru: 'Переписка с мастером внутри приложения',    en: 'In-app chat with your master' },
    { icon: 'repeat', uz: "Ishlagan ustangizni saqlab qo'ying",  ru: 'Сохраняйте мастера, с которым работали',    en: 'Save the master you worked with' },
  ],
};

// ═══════════════════════════════════════════════════════════════ FAQ
export const faq = {
  badge:    { uz: 'FAQ', ru: 'FAQ', en: 'FAQ' },
  title:    { uz: "Ko'p beriladigan savollar", ru: 'Частые вопросы', en: 'Frequently asked questions' },
  subtitle: { uz: '', ru: '', en: '' },
  ctaText:  { uz: 'Savolingizga javob topmadingizmi?', ru: 'Не нашли ответ на свой вопрос?', en: "Didn't find your answer?" },
  ctaBtn:   { uz: "Biz bilan bog'lanish", ru: 'Связаться с нами', en: 'Contact us' },
  fallback: [
    { question_uz: 'Mijoz uchun bu qancha turadi?',
      question_ru: 'Сколько это стоит для клиента?',
      question_en: 'How much does it cost for the client?',
      answer_uz: "Platformadan foydalanish mijoz uchun mutlaqo bepul. Siz faqat ustaning ishi uchun to'laysiz — narx ish boshlanishidan oldin kelishiladi. Platforma arizalar uchun ustadan haq oladi.",
      answer_ru: 'Пользование платформой для клиента полностью бесплатно. Вы платите только за работу мастера — цена согласуется до начала работ. Платформа берёт плату с мастера за заявки.',
      answer_en: 'Using the platform is completely free for the client. You only pay for the master\'s work — the price is agreed before work begins. The platform charges masters for requests.' },
    { question_uz: 'Ustalar qanday tekshiriladi?',
      question_ru: 'Как проверяются мастера?',
      question_en: 'How are masters verified?',
      answer_uz: "Har bir usta ro'yxatdan o'tishda myID — davlat identifikatsiya tizimi orqali shaxsini tasdiqlaydi. Bundan tashqari profil, ish fotolari va mijozlar sharhlari mavjud.",
      answer_ru: 'Каждый мастер при регистрации подтверждает личность через myID — государственную систему идентификации. Дополнительно есть профиль, фото работ и отзывы клиентов.',
      answer_en: 'During registration every master confirms their identity through myID — the state identification system. In addition there is a profile, work photos and client reviews.' },
    { question_uz: 'Tezkor arizaga qancha vaqtda javob keladi?',
      question_ru: 'Как быстро отвечают на срочную заявку?',
      question_en: 'How quickly is an urgent request answered?',
      answer_uz: "Shoshilinch ariza bir vaqtning o'zida 3–5 ta eng yaqin ustaga yuboriladi, qabul qilish oynasi — 60 soniya. Agar hech kim qabul qilmasa, tizim keyingi ustalar guruhiga yuboradi.",
      answer_ru: 'Срочная заявка уходит одновременно 3–5 ближайшим мастерам, окно принятия — 60 секунд. Если никто не принял, система отправляет её следующей группе мастеров.',
      answer_en: 'An urgent request goes to the 3–5 nearest masters at once; the acceptance window is 60 seconds. If nobody accepts, the system passes it to the next group of masters.' },
    { question_uz: 'Agar usta kelmasa nima bo\'ladi?',
      question_ru: 'Что если мастер не приехал?',
      question_en: "What if the master doesn't show up?",
      answer_uz: "Ilovadan qo'llab-quvvatlash xizmatiga murojaat qiling. Ariza tarixi va yozishmalar tizimda saqlanadi — biz vaziyatni ko'rib chiqamiz va boshqa ustani topishga yordam beramiz.",
      answer_ru: 'Обратитесь в поддержку прямо из приложения. История заявки и переписка сохраняются в системе — мы разберём ситуацию и поможем найти другого мастера.',
      answer_en: 'Contact support directly from the app. The request history and chat are stored in the system — we will review the situation and help you find another master.' },
    { question_uz: 'Ish sifatsiz bajarilsa-chi?',
      question_ru: 'А если работа сделана плохо?',
      question_en: 'What if the work is done poorly?',
      answer_uz: "Nizo ochish mumkin. Qo'llab-quvvatlash xizmati ariza tafsilotlari, yozishmalar va fotolarni ko'rib chiqadi. Ustaning reytingi va platformadagi maqomi ham hisobga olinadi.",
      answer_ru: 'Можно открыть спор. Служба поддержки изучит детали заявки, переписку и фотографии. Учитывается также рейтинг мастера и его статус на платформе.',
      answer_en: 'You can open a dispute. Support will review the request details, the chat and the photos. The master\'s rating and status on the platform are also taken into account.' },
    { question_uz: "To'lov qanday amalga oshiriladi?",
      question_ru: 'Как происходит оплата?',
      question_en: 'How does payment work?',
      answer_uz: "To'lovni naqd pul yoki bank kartasi orqali amalga oshirishingiz mumkin. Summa ish boshlanishidan oldin kelishiladi va ilovada qayd etiladi — shuning uchun keyin qo'shimcha to'lov paydo bo'lmaydi.",
      answer_ru: 'Оплатить можно наличными или банковской картой. Сумма согласуется до начала работ и фиксируется в приложении — поэтому доплат по факту не возникает.',
      answer_en: 'You can pay in cash or by bank card. The amount is agreed before work starts and recorded in the app — so no surprise charges appear afterwards.' },
    { question_uz: 'Qaysi hududlarda ishlaydi?',
      question_ru: 'В каких регионах работает?',
      question_en: 'Which regions do you operate in?',
      answer_uz: "UstaHub O'zbekiston bo'ylab — barcha viloyatlarda ishlaydi. Qaysi shaharda bo'lmang, ilovada yoningizdagi ustalarni topasiz.",
      answer_ru: 'UstaHub работает по всему Узбекистану — во всех областях. В каком бы городе вы ни находились, в приложении найдёте мастеров рядом с вами.',
      answer_en: 'UstaHub operates across Uzbekistan — in every region. Whichever city you are in, the app will show you masters nearby.' },
    { question_uz: "O'sha ustani qayta chaqirsam bo'ladimi?",
      question_ru: 'Можно вызвать того же мастера повторно?',
      question_en: 'Can I call the same master again?',
      answer_uz: "Ha. «Qayta chaqirish» ariza turi aynan shu uchun. Ustani saqlab qo'ying va keyingi safar to'g'ridan-to'g'ri unga murojaat qiling — qayta tanlash va tushuntirish shart emas.",
      answer_ru: 'Да. Для этого есть отдельный тип заявки «Повторный вызов». Сохраните мастера и в следующий раз обращайтесь напрямую — не нужно заново выбирать и объяснять.',
      answer_en: 'Yes. That is exactly what the "Repeat call" request type is for. Save the master and next time reach out directly — no need to choose and explain again.' },
    { question_uz: "Ro'yxatdan o'tish bepulmi?",
      question_ru: 'Регистрация бесплатная?',
      question_en: 'Is registration free?',
      answer_uz: "Ha, mijoz uchun ro'yxatdan o'tish va arizalar qoldirish bepul. Obuna to'lovi yoki yashirin komissiyalar yo'q.",
      answer_ru: 'Да, для клиента регистрация и подача заявок бесплатны. Нет подписки и скрытых комиссий.',
      answer_en: 'Yes, registration and submitting requests are free for clients. There is no subscription and no hidden fees.' },
    { question_uz: "Usta bo'lib qanday ro'yxatdan o'taman?",
      question_ru: 'Как зарегистрироваться мастером?',
      question_en: 'How do I register as a master?',
      answer_uz: "UstaHub Pro ilovasini yuklab oling, myID orqali shaxsingizni tasdiqlang va profilni to'ldiring. Batafsil — ustalar uchun sahifada.",
      answer_ru: 'Скачайте приложение UstaHub Pro, подтвердите личность через myID и заполните профиль. Подробнее — на странице для мастеров.',
      answer_en: 'Download the UstaHub Pro app, confirm your identity through myID and fill in your profile. More details on the page for masters.' },
  ],
};

// ═══════════════════════════════════════════════════════════════ FOOTER
export const footer = {
  ctaTitle: { uz: 'Usta kerakmi? Bugun boshlang.', ru: 'Нужен мастер? Начните сегодня.', en: 'Need a master? Start today.' },
  ctaText: {
    uz: 'Ilovani yuklab oling va birinchi arizangizni bir daqiqada qoldiring.',
    ru: 'Скачайте приложение и оставьте первую заявку за минуту.',
    en: 'Download the app and leave your first request in a minute.',
  },
  ctaBtn: { uz: 'Ilovani yuklab olish', ru: 'Скачать приложение', en: 'Download the app' },
  about: {
    uz: "Ishonchli ustalarni topish platformasi. Shaxsi myID orqali tasdiqlangan ustalar, shaffof narxlar va qo'llab-quvvatlash.",
    ru: 'Платформа для поиска проверенных мастеров. Личность подтверждена через myID, прозрачные цены и поддержка.',
    en: 'A platform for finding trusted masters. Identity verified through myID, transparent prices and real support.',
  },
  columns: {
    uz: [
      { title: 'Kompaniya', items: [
        { label: 'Biz haqimizda',   href: '#' },
        { label: 'Qanday ishlaydi', href: '#how-it-works' },
        { label: 'Tezkor',          href: '#tezkor' },
        { label: "Bog'lanish",      href: '#' },
      ]},
      { title: 'Xizmatlar', items: [
        { label: "Qurilish va ta'mirlash", href: '#categories' },
        { label: 'Avto xizmatlar',         href: '#categories' },
        { label: "Texnikani ta'mirlash",   href: '#categories' },
        { label: 'Barcha xizmatlar',       href: '#categories' },
      ]},
      { title: 'Yordam', items: [
        { label: 'FAQ',                   href: '#faq' },
        { label: 'Xavfsizlik',            href: '#safety' },
        { label: 'Foydalanish shartlari', href: '#' },
        { label: 'Maxfiylik siyosati',    href: '/privacy-policy' },
        { label: "Hisobni o'chirish",     href: '/delete-account' },
      ]},
    ],
    ru: [
      { title: 'Компания', items: [
        { label: 'О нас',        href: '#' },
        { label: 'Как работает', href: '#how-it-works' },
        { label: 'Tezkor',       href: '#tezkor' },
        { label: 'Контакты',     href: '#' },
      ]},
      { title: 'Услуги', items: [
        { label: 'Строительство и ремонт', href: '#categories' },
        { label: 'Авто услуги',            href: '#categories' },
        { label: 'Ремонт техники',         href: '#categories' },
        { label: 'Все услуги',             href: '#categories' },
      ]},
      { title: 'Помощь', items: [
        { label: 'FAQ',                        href: '#faq' },
        { label: 'Безопасность',               href: '#safety' },
        { label: 'Условия использования',      href: '#' },
        { label: 'Политика конфиденциальности', href: '/privacy-policy' },
        { label: 'Удалить аккаунт',            href: '/delete-account' },
      ]},
    ],
    en: [
      { title: 'Company', items: [
        { label: 'About us',     href: '#' },
        { label: 'How it works', href: '#how-it-works' },
        { label: 'Tezkor',       href: '#tezkor' },
        { label: 'Contact',      href: '#' },
      ]},
      { title: 'Services', items: [
        { label: 'Construction & repair', href: '#categories' },
        { label: 'Auto services',         href: '#categories' },
        { label: 'Appliance repair',      href: '#categories' },
        { label: 'All services',          href: '#categories' },
      ]},
      { title: 'Support', items: [
        { label: 'FAQ',             href: '#faq' },
        { label: 'Safety',          href: '#safety' },
        { label: 'Terms of use',    href: '#' },
        { label: 'Privacy policy',  href: '/privacy-policy' },
        { label: 'Delete account',  href: '/delete-account' },
      ]},
    ],
  },
  rights: { uz: 'Barcha huquqlar himoyalangan.', ru: 'Все права защищены.', en: 'All rights reserved.' },
  // Yuridik shaxs rekvizitlari — kompaniyaning rasmiy rekvizit varag'idan
  // ("8. Rekvizit", 2026-12). Manzil o'zgarsa faqat shu yer yangilanadi:
  // footer ham, maxfiylik siyosati ham shu yerdan oladi.
  phone: { display: '+998 (99) 783 01 23', href: 'tel:+998997830123' },
  company: {
    uz: '«ORBISNOVA» MChJ',
    ru: 'ООО «ORBISNOVA»',
    en: 'ORBISNOVA LLC',
  },
  address: {
    uz: 'Toshkent shahri, Yakkasaroy tumani, Rakat MFY, At Termiziy 1-tor ko‘chasi, 41, 43-uy',
    ru: 'г. Ташкент, Яккасарайский район, МФЙ Ракат, 1-й тупик ул. Ат-Термизий, дома 41, 43',
    en: 'Tashkent, Yakkasaray district, Rakat MFY, At-Termiziy 1st dead-end street, bldg. 41, 43',
  },
  taxId: {
    uz: 'STIR: 312 317 490',
    ru: 'ИНН: 312 317 490',
    en: 'TIN: 312 317 490',
  },
};

export const LANGS = L;
