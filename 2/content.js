/*
  هەموو نووسین و زانیاری و وێنەکانی ماڵپەڕ لەم یەک فایلەدان. بیگۆڕە و پەڕەکە نوێ بکەرەوە (refresh).
  Everything you read on the site is in this one file. Edit it, then refresh the page.
  ckb = کوردی ، en = English ، ar = العربية

  وێنە: لە بەشی photos ناوێک بۆ هەر وێنەیەک هەیە. لینکەکە بگۆڕە بۆ وێنەی خۆت و credit بسڕەوە.
  Photos: each one has a short id in `photos`. Swap the url for your own and clear the credit.
*/
window.SITE = {
  // کاتێک زانیاری ڕاستەقینەت دانا، بیکە بە false
  demo: true,
  lang: 'ckb', // زمانی سەرەتا

  name: { ckb: 'زاگرۆس', en: 'Zagros', ar: 'زاكروس' },
  latinName: 'Zagros',

  tagline: {
    ckb: 'لە هەولێر ڤیدیۆ و وێنە و دیزاین دروست دەکەم.',
    en: 'I make video, photographs and design in Erbil.',
    ar: 'أعمل فيديو وصور وتصاميم في أربيل.',
  },
  place: { ckb: 'هەولێر، کوردستان', en: 'Erbil, Kurdistan', ar: 'أربيل، كردستان' },
  coords: { ckb: '٣٦٫١٩° باکوور، ٤٤٫٠١° ڕۆژهەڵات', en: '36.19° N, 44.01° E', ar: '٣٦٫١٩° شمالاً، ٤٤٫٠١° شرقاً' },

  /* ------------------------------------------------------------------ photos */
  photos: {
    akre:        { url: 'https://images.unsplash.com/photo-1635714749949-26501896b36a?auto=format&fit=crop&w=2400&q=80', credit: 'Levi Meir Clancy', ratio: 2400 / 1589 },
    river:       { url: 'https://images.unsplash.com/photo-1685861800389-67ff1d9eb59f?auto=format&fit=crop&w=2400&q=80', credit: 'Ngar Amini', ratio: 2400 / 1600 },
    golden:      { url: 'https://images.unsplash.com/photo-1619896849560-f92c4330f1a6?auto=format&fit=crop&w=1600&q=80', credit: 'Marek Rucinski', ratio: 1600 / 2000 },
    cards:       { url: 'https://images.unsplash.com/photo-1763705857736-2b4f16a33758?auto=format&fit=crop&w=1600&q=80', credit: 'Rochelle Lee', ratio: 1600 / 1067 },
    barista:     { url: 'https://images.unsplash.com/photo-1520460095596-52dcd38c5f20?auto=format&fit=crop&w=1600&q=80', credit: 'Chloe Leis', ratio: 1600 / 1067 },
    perfume:     { url: 'https://images.unsplash.com/photo-1761329842950-f3551938e4da?auto=format&fit=crop&w=1600&q=80', credit: 'One91creative', ratio: 1600 / 2260 },
    billboards:  { url: 'https://images.unsplash.com/photo-1592572717955-53ce216717b4?auto=format&fit=crop&w=1800&q=80', credit: 'Morten Andreassen', ratio: 1800 / 1200 },
    studio:      { url: 'https://images.unsplash.com/photo-1563170446-9c3c0622d8a9?auto=format&fit=crop&w=1600&q=80', credit: 'Olena Bohovyk', ratio: 1600 / 2399 },
    wind:        { url: 'https://images.unsplash.com/photo-1633195215606-df0a99d17396?auto=format&fit=crop&w=1600&q=80', credit: 'Othman El Marzak', ratio: 1600 / 2000 },
    fire:        { url: 'https://images.unsplash.com/photo-1711445569449-ca1491bd475c?auto=format&fit=crop&w=1800&q=80', credit: 'Ngar Amini', ratio: 1800 / 2700 },
    citadel:     { url: 'https://images.unsplash.com/photo-1707590713835-67b4bc23fa4d?auto=format&fit=crop&w=2000&q=80', credit: 'Zanyar Ibrahim', ratio: 2000 / 1333 },
    skyline:     { url: 'https://images.unsplash.com/photo-1632700081084-0c847a4f4d64?auto=format&fit=crop&w=2000&q=80', credit: 'Levi Meir Clancy', ratio: 2000 / 1333 },
    lake:        { url: 'https://images.unsplash.com/photo-1635725972565-033dd1aaad9f?auto=format&fit=crop&w=2000&q=80', credit: 'Levi Meir Clancy', ratio: 2000 / 1330 },
    road:        { url: 'https://images.unsplash.com/photo-1721080987807-308278c72665?auto=format&fit=crop&w=2000&q=80', credit: 'Shima B.', ratio: 2000 / 1333 },
    sunset:      { url: 'https://images.unsplash.com/photo-1681680697651-ceb8cb884c88?auto=format&fit=crop&w=2600&q=80', credit: 'Taylor Keeran', ratio: 2600 / 1733 },
    peak:        { url: 'https://images.unsplash.com/photo-1670974636823-1341d802d5b4?auto=format&fit=crop&w=2600&q=80', credit: 'Isaac Maffeis', ratio: 2600 / 1463 },
    clouds:      { url: 'https://images.unsplash.com/photo-1775840538701-21f82ea63cd7?auto=format&fit=crop&w=2600&q=80', credit: 'Colin Watts', ratio: 2600 / 1733 },
    photographer:{ url: 'https://images.unsplash.com/photo-1516148066593-477d571e507f?auto=format&fit=crop&w=1600&q=80', credit: 'Braden Jarvis', ratio: 1600 / 2400 },
    camred:      { url: 'https://images.unsplash.com/photo-1611784728558-6c7d9b409cdf?auto=format&fit=crop&w=1800&q=80', credit: 'Kyle Loftus', ratio: 1800 / 1200 },
    camgold:     { url: 'https://images.unsplash.com/photo-1658846101216-38e0f3228c3f?auto=format&fit=crop&w=1600&q=80', credit: 'Michelangelo Ingrosso', ratio: 1600 / 2844 },
    filmset:     { url: 'https://images.unsplash.com/photo-1632187989763-c9c620420b4d?auto=format&fit=crop&w=2000&q=80', credit: 'Jakob Owens', ratio: 2000 / 1333 },
    rig:         { url: 'https://images.unsplash.com/photo-1518930107639-f4538ad82a00?auto=format&fit=crop&w=1600&q=80', credit: 'Chris Murray', ratio: 1600 / 2133 },
    neon:        { url: 'https://images.unsplash.com/photo-1612548403247-aa2873e9422d?auto=format&fit=crop&w=1600&q=80', credit: 'Sirisvisual', ratio: 1600 / 2400 },
    chef:        { url: 'https://images.unsplash.com/photo-1663530761401-15eefb544889?auto=format&fit=crop&w=1600&q=80', credit: 'Urban Gyllström', ratio: 1 },
    dish:        { url: 'https://images.unsplash.com/photo-1692197275441-40c874f40385?auto=format&fit=crop&w=1600&q=80', credit: 'Ethan Smith', ratio: 1600 / 1064 },
    watch:       { url: 'https://images.unsplash.com/photo-1729078946481-11912713938a?auto=format&fit=crop&w=1600&q=80', credit: 'Aditya Sethia', ratio: 1600 / 1067 },
  },

  /* -------------------------------------------------- the name on the opening */
  // هەر پارچەیەکی ناوەکە وێنەی خۆی هەیە و ناوبەناو دەیگۆڕێت
  // Each connected piece of the name shows its own photos, in turn (right to left).
  hero: {
    // لەسەر مۆبایل، ئەم وێنانە وەک دەستەیەک لە ژێر ناوەکە دادەنرێن
    // On phones these prints are piled under the name.
    phone: ['river', 'golden', 'akre', 'fire'],
    pieces: [
      ['fire', 'skyline'],
      ['golden', 'wind'],
      ['citadel', 'river'],
      ['neon', 'cards'],
      ['peak', 'lake'],
      ['river', 'golden'],
    ],
  },

  categories: {
    video: { ckb: 'ڤیدیۆ', en: 'Video', ar: 'فيديو' },
    photo: { ckb: 'وێنە', en: 'Photo', ar: 'صور' },
    design: { ckb: 'دیزاین', en: 'Design', ar: 'تصميم' },
  },

  /* ----------------------------------------------- works you fly through (6) */
  works: [
    { photo: 'akre', category: 'video', year: 2026, title: { ckb: 'شەوی نەورۆز', en: 'Newroz night', ar: 'ليلة نوروز' }, text: { ckb: 'فیلمێکی کورت لە ئاکرێ، ئەو شەوەی هەموو چیاکە ئاگری تێدا هەڵدەکرێت.', en: 'A short film in Akre, on the night the whole mountain is lit with torches.', ar: 'فيلم قصير في عقرة، ليلة يضيء فيها الجبل كله بالمشاعل.' } },
    { photo: 'river', category: 'video', year: 2025, title: { ckb: 'گەشتی چیا', en: 'Mountain journey', ar: 'رحلة جبلية' }, text: { ckb: 'سێ ڕۆژ لە ڕێگاکانی زاگرۆس، بۆ فیلمێک لەسەر سروشتی کوردستان.', en: 'Three days on the roads of the Zagros, for a film about the land.', ar: 'ثلاثة أيام على طرق زاغروس لفيلم عن طبيعة المكان.' } },
    { photo: 'golden', category: 'photo', year: 2026, title: { ckb: 'پۆرترێت لە ئێوارەدا', en: 'Portraits at dusk', ar: 'بورتريه عند الغروب' }, text: { ckb: 'تەنها ڕووناکی خۆری ئاوابوو. بێ ستۆدیۆ و بێ گڵۆپ.', en: 'Only the last of the sun. No studio and no lamps.', ar: 'آخر ضوء الشمس فقط، بلا استوديو ولا مصابيح.' } },
    { photo: 'cards', category: 'design', year: 2025, title: { ckb: 'ناسنامەی براند', en: 'Brand identity', ar: 'هوية تجارية' }, text: { ckb: 'لۆگۆ، ڕەنگ، فۆنت و کارتی کار بۆ کۆمپانیایەک.', en: 'Logo, colour, type and business cards for a company.', ar: 'شعار وألوان وخطوط وبطاقات عمل لشركة.' } },
    { photo: 'barista', category: 'video', year: 2026, title: { ckb: 'ڕیکلامی کافێ', en: 'Café commercial', ar: 'إعلان مقهى' }, text: { ckb: 'کورتە ڕیکلامێک بۆ سۆشیاڵ میدیا، لە یەک ڕۆژدا گیرا.', en: 'A short spot for social media, shot in a single day.', ar: 'إعلان قصير لمنصات التواصل، صُوّر في يوم واحد.' } },
    { photo: 'perfume', category: 'photo', year: 2024, title: { ckb: 'وێنەی بەرهەم', en: 'Product photography', ar: 'تصوير المنتجات' }, text: { ckb: 'وێنەی پاک و ورد بۆ فرۆشتنی ئۆنلاین.', en: 'Clean, detailed shots for selling online.', ar: 'صور نقية ودقيقة للبيع الإلكتروني.' } },
  ],

  /* --------------------------------------------------- the contact sheet (all) */
  // pick: true = دەوری سووری لێدەدرێت (circled in red)
  frames: [
    { photo: 'akre', category: 'video', year: 2026, title: { ckb: 'شەوی نەورۆز', en: 'Newroz night', ar: 'ليلة نوروز' }, pick: true },
    { photo: 'citadel', category: 'photo', year: 2025, title: { ckb: 'قەڵای هەولێر', en: 'Erbil citadel', ar: 'قلعة أربيل' } },
    { photo: 'camred', category: 'video', year: 2026, title: { ckb: 'لە پشت کامێرا', en: 'Behind the camera', ar: 'خلف الكاميرا' } },
    { photo: 'studio', category: 'photo', year: 2026, title: { ckb: 'پۆرترێتی ستۆدیۆ', en: 'Studio portrait', ar: 'بورتريه استوديو' }, pick: true },
    { photo: 'cards', category: 'design', year: 2025, title: { ckb: 'ناسنامەی براند', en: 'Brand identity', ar: 'هوية تجارية' } },
    { photo: 'chef', category: 'photo', year: 2025, title: { ckb: 'چێشتخانە', en: 'Kitchen', ar: 'المطبخ' } },
    { photo: 'river', category: 'video', year: 2025, title: { ckb: 'گەشتی چیا', en: 'Mountain journey', ar: 'رحلة جبلية' } },
    { photo: 'fire', category: 'photo', year: 2026, title: { ckb: 'ئاگری نەورۆز', en: 'Newroz fire', ar: 'نار نوروز' }, pick: true },
    { photo: 'billboards', category: 'design', year: 2024, title: { ckb: 'کەمپەینی ڕیکلام', en: 'Ad campaign', ar: 'حملة إعلانية' } },
    { photo: 'filmset', category: 'video', year: 2025, title: { ckb: 'سێتی فیلم', en: 'On set', ar: 'في موقع التصوير' } },
    { photo: 'watch', category: 'photo', year: 2024, title: { ckb: 'کاتژمێر', en: 'Watch', ar: 'ساعة' } },
    { photo: 'wind', category: 'photo', year: 2026, title: { ckb: 'با', en: 'Wind', ar: 'ريح' } },
    { photo: 'barista', category: 'video', year: 2026, title: { ckb: 'ڕیکلامی کافێ', en: 'Café commercial', ar: 'إعلان مقهى' } },
    { photo: 'lake', category: 'photo', year: 2025, title: { ckb: 'دەریاچە', en: 'The lake', ar: 'البحيرة' } },
    { photo: 'camgold', category: 'video', year: 2024, title: { ckb: 'گرتنی بۆنە', en: 'Event coverage', ar: 'تغطية مناسبة' } },
    { photo: 'perfume', category: 'photo', year: 2024, title: { ckb: 'بۆنی نوێ', en: 'New scent', ar: 'عطر جديد' } },
    { photo: 'sunset', category: 'photo', year: 2025, title: { ckb: 'ئێوارەی چیا', en: 'Ridge at dusk', ar: 'غروب الجبل' } },
    { photo: 'neon', category: 'video', year: 2025, title: { ckb: 'ڕیکلامی کەرەستە', en: 'Gear spot', ar: 'إعلان معدات' } },
    { photo: 'dish', category: 'photo', year: 2024, title: { ckb: 'ژەمی ئێوارە', en: 'Dinner plate', ar: 'طبق العشاء' }, pick: true },
    { photo: 'golden', category: 'photo', year: 2026, title: { ckb: 'پۆرترێت لە ئێوارەدا', en: 'Portraits at dusk', ar: 'بورتريه عند الغروب' } },
  ],

  about: {
    title: { ckb: 'من زاگرۆسم', en: 'I am Zagros', ar: 'أنا زاكروس' },
    text: {
      ckb: 'زۆرتر ڤیدیۆی ڕیکلام و وێنەی بەرهەم و لۆگۆ دروست دەکەم. پێش ئەوەی دەست پێ بکەم، حەز دەکەم دابنیشین و بزانم کارەکەت چییە و خەڵک بۆچی دێنە لات.',
      en: 'Mostly I make short adverts, product photographs and logos. Before I start, I like to sit down with you and learn what you do and why people come to you.',
      ar: 'أغلب شغلي إعلانات قصيرة وتصوير منتجات وشعارات. قبل أن أبدأ، أحب أن نجلس وأعرف ما هو عملك ولماذا يأتي الناس إليك.',
    },
    // وێنەی خۆت لێرە دابنێ (بۆ نموونە ناوی وێنەیەک لە photos)
    photo: 'photographer',
    facts: [
      { label: { ckb: 'شوێن', en: 'Based in', ar: 'المكان' }, value: { ckb: 'هەولێر', en: 'Erbil', ar: 'أربيل' } },
      { label: { ckb: 'دەستم پێکرد', en: 'Working since', ar: 'أعمل منذ' }, value: { ckb: '٢٠٢١', en: '2021', ar: '٢٠٢١' } },
      { label: { ckb: 'زمان', en: 'Languages', ar: 'اللغات' }, value: { ckb: 'کوردی، عەرەبی، ئینگلیزی', en: 'Kurdish, Arabic, English', ar: 'الكردية والعربية والإنجليزية' } },
    ],
  },

  services: [
    { demo: 'video', title: { ckb: 'ڤیدیۆ', en: 'Video', ar: 'الفيديو' }, text: { ckb: 'ڕیکلام، ڕیلز و گرتنی بۆنەکان. لە بیرۆکەوە تا مۆنتاژ.', en: 'Adverts, reels and events, from the first idea through to the edit.', ar: 'إعلانات وريلز وتغطية مناسبات، من الفكرة إلى المونتاج.' }, shots: ['filmset', 'barista', 'camred', 'river', 'akre'] },
    { demo: 'photo', title: { ckb: 'وێنە', en: 'Photography', ar: 'التصوير' }, text: { ckb: 'پۆرترێت، خواردن، بەرهەم و شوێنی کارەکەت.', en: 'Portraits, food, products and your place of work.', ar: 'بورتريه وطعام ومنتجات ومكان عملك.' }, shot: 'billboards' },
    { demo: 'design', title: { ckb: 'دیزاین', en: 'Design', ar: 'التصميم' }, text: { ckb: 'لۆگۆ، پۆست، چاپەمەنی و تابلۆ.', en: 'Logos, posts, print and signs.', ar: 'شعارات ومنشورات ومطبوعات ولوحات.' }, shot: 'fire' },
    { demo: 'web', title: { ckb: 'وێبسایت', en: 'Websites', ar: 'المواقع' }, text: { ckb: 'ماڵپەڕێکی سادە و خێرا کە کارەکەت بە ڕوونی پیشان بدات.', en: 'A simple, fast site that shows your business clearly.', ar: 'موقع بسيط وسريع يعرض عملك بوضوح.' }, shots: ['dish', 'chef', 'barista'] },
  ],

  journey: [
    { year: 2021, photo: 'rig', title: { ckb: 'یەکەم هەنگاو', en: 'First steps', ar: 'الخطوة الأولى' }, text: { ckb: 'دەستم بە فێربوونی دیزاین و وێنەگرتن کرد.', en: 'Started learning design and photography.', ar: 'بدأت تعلم التصميم والتصوير.' } },
    { year: 2023, photo: 'barista', title: { ckb: 'یەکەم کڕیار', en: 'First client', ar: 'أول عميل' }, text: { ckb: 'یەکەم پڕۆژەی پیشەییم تەواو کرد.', en: 'Delivered my first paid project.', ar: 'أنجزت أول مشروع احترافي.' } },
    { year: 2025, photo: 'filmset', title: { ckb: 'ستۆدیۆی خۆم', en: 'My own studio', ar: 'الاستوديو الخاص' }, text: { ckb: 'کەرەستە و شوێنی کاری خۆم دامەزراند.', en: 'Put together my own kit and workspace.', ar: 'جهزت معداتي ومكان عملي.' } },
    { year: 2027, photo: '', title: { ckb: 'کاری داهاتوو', en: 'The next job', ar: 'العمل القادم' }, text: { ckb: 'لەوانەیە کارەکەی تۆ بێت.', en: 'It could be yours.', ar: 'ربما يكون مشروعك.' } },
  ],

  contact: {
    photo: 'clouds',
    phone: '0750 000 0000',
    whatsapp: '0750 000 0000',
    email: 'zagros@example.com',
    links: [
      { name: 'Instagram', url: '#' },
      { name: 'TikTok', url: '#' },
      { name: 'YouTube', url: '#' },
      { name: 'Telegram', url: '#' },
    ],
  },

  /* ----------------------------------------------------------- small words */
  ui: {
    nav: {
      works: { ckb: 'کارەکان', en: 'Work', ar: 'الأعمال' },
      about: { ckb: 'دەربارە', en: 'About', ar: 'نبذة' },
      services: { ckb: 'خزمەتگوزاری', en: 'Services', ar: 'الخدمات' },
      journey: { ckb: 'ڕێگاکە', en: 'Journey', ar: 'المسيرة' },
      contact: { ckb: 'پەیوەندی', en: 'Contact', ar: 'تواصل' },
      menu: { ckb: 'مینیو', en: 'Menu', ar: 'القائمة' },
      close: { ckb: 'داخستن', en: 'Close', ar: 'إغلاق' },
    },
    scroll: { ckb: 'بۆ خوارەوە', en: 'Scroll', ar: 'مرّر للأسفل' },
    view: { ckb: 'بە گەورەیی ببینە', en: 'View large', ar: 'عرض بالحجم الكامل' },
    viewShort: { ckb: 'بینین', en: 'View', ar: 'عرض' },
    go: { ckb: 'بڕۆ', en: 'Go', ar: 'اذهب' },
    selected: { ckb: 'کارە هەڵبژێردراوەکان', en: 'Selected work', ar: 'أعمال مختارة' },
    sheetTitle: { ckb: 'هەموو کارەکان', en: 'All frames', ar: 'كل الأعمال' },
    sheetNote: { ckb: 'ئەوانەی بە سوور دەوریان لێدراوە، هەڵبژاردەی خۆمن.', en: 'The ones circled in red are my favourites.', ar: 'المحاطة بالأحمر هي المفضلة عندي.' },
    all: { ckb: 'هەموو', en: 'All', ar: 'الكل' },
    develop: { ckb: 'سکرۆڵ بکە تا وێنەکە دەربکەوێت', en: 'Scroll to develop the print', ar: 'مرّر حتى تظهر الصورة' },
    servicesTitle: { ckb: 'چیت بۆ دەکەم', en: 'What I can do for you', ar: 'ماذا أقدّم لك' },
    hintVideo: { ckb: 'ماوسەکەت بەسەر هێڵی کاتدا ببە', en: 'Move along the timeline to scrub', ar: 'مرّر المؤشر على الخط الزمني' },
    hintVideoTouch: { ckb: 'پەنجەت بەسەر هێڵی کاتدا ڕابکێشە', en: 'Drag along the timeline', ar: 'اسحب إصبعك على الخط الزمني' },
    hintPhoto: { ckb: 'شوێنێک بۆ فۆکەس هەڵبژێرە و دەرچەی هاوێنە بگۆڕە', en: 'Choose where to focus, then change the aperture', ar: 'اختر نقطة التركيز ثم غيّر فتحة العدسة' },
    hintDesign: { ckb: 'چوار ڕەنگی چاپ. بیانجوڵێنە تا لێک جیا ببنەوە', en: 'Four printing inks. Move to pull them apart', ar: 'أربعة أحبار للطباعة. حرّك لتفصلها' },
    hintWeb: { ckb: 'دەستەکە ڕابکێشە: پەڕەکە لەگەڵ هەموو شاشەیەک دەگونجێت', en: 'Drag the handle: the page fits any screen', ar: 'اسحب المقبض: الصفحة تناسب كل شاشة' },
    journeyTitle: { ckb: 'تا ئێستا', en: 'So far', ar: 'حتى الآن' },
    yourPhoto: { ckb: 'ئەم شوێنە بۆ وێنەی تۆیە', en: 'This space is for your photo', ar: 'هذا المكان لصورتك' },
    talk: { ckb: 'با قسە بکەین', en: 'Let’s talk', ar: 'لنتحدث' },
    talkText: { ckb: 'پێم بڵێ چیت دەوێت، وەڵامت دەدەمەوە.', en: 'Tell me what you need and I will answer.', ar: 'أخبرني بما تحتاج وسأرد عليك.' },
    phone: { ckb: 'تەلەفۆن', en: 'Phone', ar: 'الهاتف' },
    whatsapp: { ckb: 'واتساپ', en: 'WhatsApp', ar: 'واتساب' },
    email: { ckb: 'ئیمەیڵ', en: 'Email', ar: 'البريد' },
    follow: { ckb: 'سۆشیاڵ میدیا', en: 'Social', ar: 'التواصل الاجتماعي' },
    top: { ckb: 'گەڕانەوە بۆ سەرەوە', en: 'Back to top', ar: 'العودة للأعلى' },
    sample: { ckb: 'وێنە و زانیارییەکان نموونەن', en: 'Photos and details are samples', ar: 'الصور والمعلومات نماذج' },
    photoBy: { ckb: 'وێنە', en: 'Photo', ar: 'تصوير' },
    credits: { ckb: 'وێنەگرەکان لە Unsplash', en: 'Photographers on Unsplash', ar: 'المصورون من Unsplash' },
    prev: { ckb: 'پێشتر', en: 'Previous', ar: 'السابق' },
    next: { ckb: 'دواتر', en: 'Next', ar: 'التالي' },
  },
};
