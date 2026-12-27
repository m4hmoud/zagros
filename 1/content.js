/*
  هەموو نووسین و وێنەکانی ماڵپەڕ لێرەدایە. تەنها ئەم فایلە بگۆڕە و پەڕەکە نوێ بکەرەوە.
  All text and images of the site live here. Edit this file, then refresh the page.
  ckb = کوردی ، en = English ، ar = العربية

  وێنەی خۆت: بیخەرە ناو فۆڵدەری media و بنووسە image: 'media/kar1.jpg' ، پاشان credit بسڕەوە.
*/
(function () {
  // Unsplash sample photos (for viewing and testing only)
  var U = function (id) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=1600&q=80'; };
  var IMG = {
    barista: U('1520460095596-52dcd38c5f20'), chef: U('1663530761401-15eefb544889'), dish: U('1692197275441-40c874f40385'),
    studio: U('1563170446-9c3c0622d8a9'), golden: U('1619896849560-f92c4330f1a6'), wind: U('1633195215606-df0a99d17396'),
    storm: U('1665561875559-296e073f6145'), road: U('1721080987807-308278c72665'), lake: U('1635725972565-033dd1aaad9f'),
    brand: U('1763705857736-2b4f16a33758'), perfume: U('1761329842950-f3551938e4da'), watch: U('1729078946481-11912713938a'),
    fire: U('1711445569449-ca1491bd475c'), citadel: U('1707590713835-67b4bc23fa4d'), skyline: U('1632700081084-0c847a4f4d64'),
    billboards: U('1592572717955-53ce216717b4'), dusk: U('1516148066593-477d571e507f'), set: U('1632187989763-c9c620420b4d'),
    red: U('1611784728558-6c7d9b409cdf'), neon: U('1612548403247-aa2873e9422d'), rig: U('1518930107639-f4538ad82a00'),
    akre: U('1635714749949-26501896b36a')
  };

  window.SITE = {
    // کاتێک هەموو زانیارییەکان ڕاستەقینە بوون، بیکە بە false تا نیشانەی "نموونە" لاچێت.
    demo: true,

    name: { ckb: 'زاگرۆس', en: 'Zagros', ar: 'زاكروس' },
    tagline: {
      ckb: 'لە هەولێر ڤیدیۆ و وێنە و دیزاین دروست دەکەم.',
      en: 'I make video, photographs and design in Erbil.',
      ar: 'أصنع الفيديو والصور والتصاميم في أربيل.'
    },

    ui: {
      nav: {
        works: { ckb: 'کارەکان', en: 'Work', ar: 'الأعمال' },
        about: { ckb: 'دەربارە', en: 'About', ar: 'نبذة' },
        services: { ckb: 'خزمەتگوزاری', en: 'Services', ar: 'الخدمات' },
        journey: { ckb: 'ڕێگا', en: 'Journey', ar: 'المسيرة' },
        contact: { ckb: 'پەیوەندی', en: 'Contact', ar: 'تواصل' }
      },
      menu: { ckb: 'مێنیو', en: 'Menu', ar: 'القائمة' },
      close: { ckb: 'داخستن', en: 'Close', ar: 'إغلاق' },
      view: { ckb: 'بینین', en: 'View', ar: 'عرض' },
      next: { ckb: 'دواتر', en: 'Next', ar: 'التالي' },
      prev: { ckb: 'پێشتر', en: 'Previous', ar: 'السابق' },
      seeWork: { ckb: 'کارەکانم ببینە', en: 'See the work', ar: 'شاهد الأعمال' },
      sample: { ckb: 'وێنە و زانیارییەکان نموونەن', en: 'Photos and details are samples', ar: 'الصور والمعلومات تجريبية' },
      photoBy: { ckb: 'وێنە', en: 'Photo', ar: 'تصوير' },
      worksTitle: { ckb: 'کارەکان', en: 'Selected work', ar: 'الأعمال' },
      worksNote: { ckb: 'هەندێک لەو کارانەی لە ساڵانی ڕابردوودا کردوومن.', en: 'Some of what I have made over the last few years.', ar: 'بعض ما أنجزته خلال السنوات الأخيرة.' },
      servicesTitle: { ckb: 'چی دەکەم', en: 'What I do', ar: 'ما أقدمه' },
      servicesNote: { ckb: 'دەتوانیت یەکێکیان داوا بکەیت، یان هەموویان پێکەوە.', en: 'Ask for one of them, or put them together.', ar: 'اطلب واحدة منها، أو اجمعها معاً.' },
      journeyTitle: { ckb: 'ڕێگاکە', en: 'The road so far', ar: 'الطريق إلى هنا' },
      journeyNote: { ckb: 'لە یەکەم وێنەوە تا ئەمڕۆ.', en: 'From the first photograph to now.', ar: 'من الصورة الأولى حتى اليوم.' },
      call: { ckb: 'پەیوەندی بکە', en: 'Call', ar: 'اتصل' },
      whatsapp: { ckb: 'واتساپ', en: 'WhatsApp', ar: 'واتساب' },
      email: { ckb: 'ئیمەیڵ', en: 'Email', ar: 'البريد الإلكتروني' },
      credits: { ckb: 'وێنەکان', en: 'Photographs', ar: 'الصور' },
      creditsNote: {
        ckb: 'هەموو وێنەکان لە Unsplash ـەوە هاتوون و هی زاگرۆس نین. تەنها بۆ نموونە دانراون.',
        en: 'All photographs come from Unsplash and are not by Zagros. They are placeholders.',
        ar: 'جميع الصور من Unsplash وليست من أعمال زاكروس، وهي للعرض فقط.'
      },
      opening: { ckb: 'سەرەتا', en: 'Opening', ar: 'المقدمة' },
      backTop: { ckb: 'گەڕانەوە بۆ سەرەتا', en: 'Back to the start', ar: 'العودة إلى البداية' },
      fireworks: { ckb: 'دەست لە ئاسمان بدە', en: 'Tap the sky', ar: 'المس السماء' }
    },

    // کاتژمێری سەرەوە: ماڵپەڕەکە وەک یەک ڕۆژە لە چیا
    day: {
      top: { time: '05:14', label: { ckb: 'بەرەبەیان', en: 'First light', ar: 'الفجر' } },
      about: { time: '06:05', label: { ckb: 'خۆرهەڵاتن', en: 'Sunrise', ar: 'الشروق' } },
      works: { time: '11:40', label: { ckb: 'نیوەڕۆ', en: 'Midday', ar: 'الظهيرة' } },
      services: { time: '16:30', label: { ckb: 'دوانیوەڕۆ', en: 'Afternoon', ar: 'العصر' } },
      journey: { time: '18:52', label: { ckb: 'ئێوارە', en: 'Dusk', ar: 'الغروب' } },
      contact: { time: '21:30', label: { ckb: 'شەوی نەورۆز', en: 'Newroz night', ar: 'ليلة نوروز' } }
    },

    hero: { credit: 'Isaac Maffeis' },

    about: {
      title: { ckb: 'من زاگرۆسم', en: 'I am Zagros', ar: 'أنا زاكروس' },
      text: {
        ckb: 'زۆرتر ڤیدیۆی ڕیکلام و وێنەی بەرهەم و لۆگۆ دروست دەکەم. پێش ئەوەی دەست پێ بکەم، حەز دەکەم دابنیشین و بزانم کارەکەت چییە و خەڵک بۆچی دێنە لات.',
        en: 'Mostly I make short adverts, product photographs and logos. Before I start, I like to sit down with you and learn what you do and why people come to you.',
        ar: 'أغلب شغلي إعلانات قصيرة وتصوير منتجات وشعارات. قبل أن أبدأ، أحب أن نجلس وأعرف ما هو عملك ولماذا يأتي الناس إليك.'
      },
      // وێنەی زاگرۆس لێرە دابنێ، بۆ نموونە 'media/zagros.jpg'
      photo: IMG.dusk, credit: 'Braden Jarvis', pos: '50% 74%',
      still: { image: IMG.set, credit: 'Jakob Owens', caption: { ckb: 'لە کاتی کارکردندا', en: 'On a working day', ar: 'أثناء العمل' } }
    },

    facts: [
      { label: { ckb: 'شوێن', en: 'Based in', ar: 'المكان' }, value: { ckb: 'هەولێر', en: 'Erbil', ar: 'أربيل' } },
      { label: { ckb: 'دەستم پێکرد', en: 'Working since', ar: 'أعمل منذ' }, value: { ckb: '٢٠٢١', en: '2021', ar: '٢٠٢١' } },
      { label: { ckb: 'زمان', en: 'Languages', ar: 'اللغات' }, value: { ckb: 'کوردی، عەرەبی، ئینگلیزی', en: 'Kurdish, Arabic, English', ar: 'الكردية والعربية والإنجليزية' } }
    ],

    categories: {
      video: { ckb: 'ڤیدیۆ', en: 'Video', ar: 'فيديو' },
      photo: { ckb: 'وێنە', en: 'Photography', ar: 'تصوير' },
      design: { ckb: 'دیزاین', en: 'Design', ar: 'تصميم' }
    },

    /*
      layout: 'full' وێنەیەکی گەورە ، 'trio' سێ وێنە ، 'duo' دوو وێنە ، 'split' وێنە و نووسین تەنیشت یەک
      pos: کام بەشی وێنەکە دیار بێت (ئاسۆیی ستوونی) ، video: فایلی mp4 یان لینک ، stills: وێنەی زیاتر
    */
    works: [
      {
        category: 'video', year: 2025, layout: 'full', image: IMG.storm, pos: '50% 50%', credit: 'Alexandru-Bogdan Ghita',
        title: { ckb: 'گەشتی چیا', en: 'Mountain journey', ar: 'رحلة جبلية' },
        text: { ckb: 'فیلمێکی کورت لەسەر سروشتی کوردستان.', en: 'A short film about the nature of Kurdistan.', ar: 'فيلم قصير عن طبيعة كردستان.' },
        stills: [{ image: IMG.road, credit: 'Shima B.' }, { image: IMG.lake, credit: 'Levi Meir Clancy' }], video: '', link: ''
      },
      {
        category: 'video', year: 2026, layout: 'trio', image: IMG.barista, pos: '50% 40%', credit: 'Chloe Leis',
        title: { ckb: 'ڕیکلامی کافێ', en: 'Café commercial', ar: 'إعلان مقهى' },
        text: { ckb: 'کورتە ڕیکلامێک بۆ سۆشیاڵ میدیا.', en: 'A short spot made for social media.', ar: 'إعلان قصير لمنصات التواصل.' },
        stills: [{ image: IMG.chef, credit: 'Urban Gyllström', pos: '50% 50%' }, { image: IMG.dish, credit: 'Ethan Smith', pos: '55% 50%' }], video: '', link: ''
      },
      {
        category: 'video', year: 2025, layout: 'split', image: IMG.fire, pos: '50% 40%', credit: 'Ngar Amini', tone: '#1b0e0c',
        title: { ckb: 'ئاگری نەورۆز', en: 'Newroz fires', ar: 'نار نوروز' },
        text: { ckb: 'کورتە فیلمێک لەسەر شەوی نەورۆز و ئەو خەڵکەی دەوری ئاگرەکە.', en: 'A short film about Newroz night and the people around the fire.', ar: 'فيلم قصير عن ليلة نوروز والناس حول النار.' },
        stills: [], video: '', link: ''
      },
      {
        category: 'photo', year: 2024, layout: 'full', image: IMG.citadel, pos: '50% 62%', credit: 'Zanyar Ibrahim',
        title: { ckb: 'قەڵای هەولێر', en: 'Erbil Citadel', ar: 'قلعة أربيل' },
        text: { ckb: 'زنجیرە وێنەیەک لە قەڵا و دەوروبەری.', en: 'A series on the citadel and the streets around it.', ar: 'سلسلة صور للقلعة ومحيطها.' },
        stills: [{ image: IMG.skyline, credit: 'Levi Meir Clancy' }], video: '', link: ''
      },
      {
        category: 'photo', year: 2026, layout: 'trio', image: IMG.studio, pos: '50% 30%', credit: 'Olena Bohovyk',
        title: { ckb: 'پۆرترێتی ستۆدیۆ', en: 'Studio portraits', ar: 'بورتريه استوديو' },
        text: { ckb: 'ڕووناکی و ڕەنگ بە شێوازی سینەمایی.', en: 'Cinematic light and colour.', ar: 'إضاءة وألوان سينمائية.' },
        stills: [{ image: IMG.golden, credit: 'Marek Rucinski', pos: '50% 35%' }, { image: IMG.wind, credit: 'Othman El Marzak', pos: '50% 30%' }], video: '', link: ''
      },
      {
        category: 'photo', year: 2024, layout: 'duo', image: IMG.perfume, pos: '50% 66%', credit: 'One91creative',
        title: { ckb: 'وێنەی بەرهەم', en: 'Product photography', ar: 'تصوير المنتجات' },
        text: { ckb: 'وێنەی پاک و ورد بۆ فرۆشتنی ئۆنلاین.', en: 'Clean, detailed shots for selling online.', ar: 'صور نقية ودقيقة للبيع الإلكتروني.' },
        stills: [{ image: IMG.watch, credit: 'Aditya Sethia', pos: '55% 50%' }], video: '', link: ''
      },
      {
        category: 'design', year: 2025, layout: 'split', image: IMG.brand, pos: '55% 50%', credit: 'Rochelle Lee', tone: '#1a1614', flip: true,
        title: { ckb: 'ناسنامەی براند', en: 'Brand identity', ar: 'هوية تجارية' },
        text: { ckb: 'لۆگۆ، ڕەنگ و فۆنت بۆ کۆمپانیایەک.', en: 'Logo, colour and type for a company.', ar: 'شعار وألوان وخطوط لشركة.' },
        stills: [], video: '', link: ''
      },
      {
        category: 'design', year: 2024, layout: 'full', image: IMG.billboards, pos: '50% 50%', credit: 'Morten Andreassen',
        title: { ckb: 'کەمپەینی ڕیکلام', en: 'Ad campaign', ar: 'حملة إعلانية' },
        text: { ckb: 'پۆست و بیلبۆرد بە یەک شێواز.', en: 'Posts and billboards in one visual voice.', ar: 'منشورات ولوحات بأسلوب واحد.' },
        stills: [], video: '', link: ''
      }
    ],

    services: [
      { image: IMG.red, credit: 'Kyle Loftus', pos: '62% 50%', title: { ckb: 'ڤیدیۆ', en: 'Video', ar: 'الفيديو' }, text: { ckb: 'ڕیکلام، ڕیلز و گرتنی بۆنەکان. لە بیرۆکەوە تا مۆنتاژ.', en: 'Adverts, reels and events, from the idea through to the edit.', ar: 'إعلانات وريلز وتغطية مناسبات، من الفكرة إلى المونتاج.' } },
      { image: IMG.neon, credit: 'Sirisvisual', pos: '45% 55%', title: { ckb: 'وێنە', en: 'Photography', ar: 'التصوير' }, text: { ckb: 'پۆرترێت، خواردن، بەرهەم و شوێنی کارەکەت.', en: 'Portraits, food, products and your place of work.', ar: 'بورتريه وطعام ومنتجات ومكان عملك.' } },
      { image: IMG.brand, credit: 'Rochelle Lee', pos: '48% 50%', title: { ckb: 'دیزاین', en: 'Design', ar: 'التصميم' }, text: { ckb: 'لۆگۆ، پۆست، چاپەمەنی و تابلۆ.', en: 'Logos, posts, print and signage.', ar: 'شعارات ومنشورات ومطبوعات ولوحات.' } },
      { image: IMG.billboards, credit: 'Morten Andreassen', pos: '62% 50%', title: { ckb: 'وێبسایت', en: 'Websites', ar: 'المواقع' }, text: { ckb: 'ماڵپەڕێکی سادە و خێرا کە کارەکەت بە ڕوونی پیشان بدات.', en: 'A simple, fast site that shows your business clearly.', ar: 'موقع بسيط وسريع يعرض عملك بوضوح.' } }
    ],

    // وێنەی ڕێگاکە ئامادەکراوە (img/road-dusk.jpg). هێڵی ڕووناکی بەپێی ئەو وێنەیە کێشراوە.
    journeyCredit: 'Ngar Amini',
    journey: [
      { year: 2021, title: { ckb: 'یەکەم هەنگاو', en: 'First steps', ar: 'الخطوة الأولى' }, text: { ckb: 'دەستم بە فێربوونی دیزاین و وێنەگرتن کرد.', en: 'I started learning design and photography.', ar: 'بدأت تعلم التصميم والتصوير.' } },
      { year: 2023, title: { ckb: 'یەکەم کڕیار', en: 'First client', ar: 'أول عميل' }, text: { ckb: 'یەکەم پڕۆژەی پیشەییم تەواو کرد.', en: 'I delivered my first professional project.', ar: 'أنجزت أول مشروع احترافي.' } },
      { year: 2025, title: { ckb: 'ستۆدیۆی خۆم', en: 'My own studio', ar: 'الاستوديو الخاص' }, text: { ckb: 'کەرەستە و شوێنی کاری خۆم دامەزراند.', en: 'I built my own kit and workspace.', ar: 'جهزت معداتي ومكان عملي.' } },
      { year: 2027, title: { ckb: 'کاری داهاتوو', en: 'Next job', ar: 'العمل القادم' }, text: { ckb: 'لەوانەیە کارەکەی تۆ بێت.', en: 'It could be your project.', ar: 'ربما يكون مشروعك.' } }
    ],

    contact: {
      title: { ckb: 'کارێکت هەیە؟', en: 'Got something to make?', ar: 'هل لديك عمل؟' },
      text: { ckb: 'تەلەفۆنم بۆ بکە، یان لە واتساپ نامەیەکم بۆ بنێرە.', en: 'Call me, or send me a message on WhatsApp.', ar: 'اتصل بي، أو أرسل لي رسالة على واتساب.' },
      // ژمارە و لینکەکان نموونەن. هی خۆت دابنێ.
      phone: '0750 000 0000',
      whatsapp: '#',
      email: 'hello@example.com',
      socials: { Instagram: '#', Facebook: '#', TikTok: '#', YouTube: '#', Telegram: '#' },
      location: { ckb: 'هەولێر، کوردستان', en: 'Erbil, Kurdistan', ar: 'أربيل، كردستان' },
      image: IMG.akre, credit: 'Levi Meir Clancy'
    }
  };
})();
