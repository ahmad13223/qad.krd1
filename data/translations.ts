// QAD Podcast - Multilingual Data
// Supports: Sorani Kurdish (ckb), Arabic (ar), English (en)

export type Language = 'ckb' | 'ar' | 'en';

export const translations = {
  ckb: {
    // Navigation
    nav: {
      home: 'سەرەکی',
      episodes: 'ئەلقەکان',
      guests: 'میوانەکان',
      about: 'دەربارە',
      contact: 'پەیوەندی',
      language: 'زمان'
    },
    // Hero Section
    hero: {
      title: 'QAD پۆدکاست',
      tagline: 'مێژوو لە یەک لاپەڕەدا',
      mission: 'گفتوگۆی قووڵ لەگەڵ کەسایەتییە گرنگەکانی مێژوو و ئەمڕۆ، بۆ پاراستن و گەیاندنی زانیاری بە نەوەکانی داهاتوو.',
      watchYoutube: 'سەیرکردن لە یوتیوب',
      latestEpisode: 'دوایین ئەلقە',
      subscribe: 'بەشداربوون'
    },
    // Episodes
    episodes: {
      title: 'ئەرشیفی ئەلقەکان',
      subtitle: 'هەموو قسەکردنەکان، وەک لاپەڕەکانی مێژوو پاراستراون',
      filter: {
        all: 'هەموو',
        season: 'وەرز',
        guest: 'میوان',
        theme: 'بابەت'
      },
      watch: 'سەیرکردن',
      listen: 'گوێگرتن',
      episode: 'ئەلقەی',
      duration: 'ماوە',
      date: 'بەروار',
      chapters: 'بەشەکان',
      share: 'هاوبەشکردن',
      next: 'داهاتوو',
      previous: 'پێشوو'
    },
    // Guests
    guests: {
      title: 'میوانەکانمان',
      subtitle: 'کەسایەتییە بەناوبانگەکانی مێژوو، کولتوور، و زانست',
      episodes: 'ئەلقەکان',
      bio: 'ژیاننامە',
      highlights: 'دەربارە',
      quotes: 'وتەکان'
    },
    // About
    about: {
      title: 'دەربارەی QAD',
      subtitle: 'چیرۆکی سەفەرمان',
      story: 'QAD پۆدکاست لە ساڵی ٢٠٢٠ دامەزرا بە مەبەستی پاراستن و گەیاندنی مێژوو و کولتووری کوردی. ئێمە باوەڕمان بە هێزی گفتوگۆ هەیە بۆ گەیاندنی زانیاری و بیرکردنەوە بە نەوەکانی داهاتوو.',
      foundation: 'بنکەی QAD',
      foundationDesc: 'QAD پۆدکاست بەشێکە لە بنکەی QAD کە خەباتکارە بۆ پەرەپێدانی فەرهەنگ و زانست لە کوردستان و جیهان.',
      vision: 'دیمەن',
      visionDesc: 'بوون بە پلاتفۆرمی سەرەکی بۆ گفتوگۆی قووڵ و ئەکادیمی لە ناوچەکەدا.',
      mission: 'ئەرک',
      missionDesc: 'پاراستن و گەیاندنی مێژوو و کولتوور بە ڕێگای گفتوگۆی پیشەیی لەگەڵ پسپۆڕان.',
      values: 'بەهاکان',
      valuesList: ['ڕاستگۆیی', 'پیشەییەتی', 'ڕێزلێنان', 'نوێکاری']
    },
    // Contact
    contact: {
      title: 'پەیوەندیمان پێوە بکە',
      subtitle: 'ئێمە ئامادەین بۆ گوێگرتن لە بیرۆکەکانت',
      name: 'ناو',
      email: 'ئیمەیڵ',
      subject: 'بابەت',
      message: 'پەیام',
      send: 'ناردن',
      suggestGuest: 'پێشنیاری میوان',
      suggestTopic: 'پێشنیاری بابەت',
      success: 'سوپاس! پەیامەکەت نێردرا.'
    },
    // Footer
    footer: {
      rights: 'هەموو مافەکان پارێزراون',
      foundation: 'بنکەی QAD',
      followUs: 'شوێنمان بکەوە',
      newsletter: 'بەشداربوون لە نامەلیست'
    },
    // Common
    common: {
      loading: 'چاوەڕوان بە...',
      error: 'هەڵە ڕوویدا',
      readMore: 'زیاتر بخوێنەرەوە',
      viewAll: 'هەموو ببینە'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      episodes: 'الحلقات',
      guests: 'الضيوف',
      about: 'حولنا',
      contact: 'اتصل بنا',
      language: 'اللغة'
    },
    hero: {
      title: 'بودكاست QAD',
      tagline: 'التاريخ في صفحة واحدة',
      mission: 'حوارات عميقة مع شخصيات تاريخية ومعاصرة مؤثرة، للحفاظ على المعرفة ونقلها للأجيال القادمة.',
      watchYoutube: 'شاهد على يوتيوب',
      latestEpisode: 'أحدث حلقة',
      subscribe: 'اشترك'
    },
    episodes: {
      title: 'أرشيف الحلقات',
      subtitle: 'كل المحادثات، محفوظة كصفحات من التاريخ',
      filter: {
        all: 'الكل',
        season: 'الموسم',
        guest: 'الضيف',
        theme: 'الموضوع'
      },
      watch: 'شاهد',
      listen: 'استمع',
      episode: 'الحلقة',
      duration: 'المدة',
      date: 'التاريخ',
      chapters: 'الفصول',
      share: 'مشاركة',
      next: 'التالي',
      previous: 'السابق'
    },
    guests: {
      title: 'ضيوفنا',
      subtitle: 'شخصيات بارزة في التاريخ والثقافة والعلوم',
      episodes: 'الحلقات',
      bio: 'السيرة الذاتية',
      highlights: 'أبرز النقاط',
      quotes: 'اقتباسات'
    },
    about: {
      title: 'عن QAD',
      subtitle: 'قصة رحلتنا',
      story: 'تأسس بودكاست QAD في عام 2020 بهدف الحفاظ على التاريخ والثقافة الكردية ونشرها. نؤمن بقوة الحوار لنقل المعرفة والأفكار للأجيال القادمة.',
      foundation: 'مؤسسة QAD',
      foundationDesc: 'بودكاست QAD هو جزء من مؤسسة QAD التي تعمل على تطوير الثقافة والعلوم في كردستان والعالم.',
      vision: 'الرؤية',
      visionDesc: 'أن نكون المنصة الرائدة للحوار العميق والأكاديمي في المنطقة.',
      mission: 'الرسالة',
      missionDesc: 'الحفاظ على التاريخ والثقافة ونشرها من خلال حوارات مهنية مع الخبراء.',
      values: 'القيم',
      valuesList: ['الصدق', 'المهنية', 'الاحترام', 'الابتكار']
    },
    contact: {
      title: 'تواصل معنا',
      subtitle: 'نحن مستعدون للاستماع لأفكارك',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      subject: 'الموضوع',
      message: 'الرسالة',
      send: 'إرسال',
      suggestGuest: 'اقتراح ضيف',
      suggestTopic: 'اقتراح موضوع',
      success: 'شكراً! تم إرسال رسالتك.'
    },
    footer: {
      rights: 'جميع الحقوق محفوظة',
      foundation: 'مؤسسة QAD',
      followUs: 'تابعنا',
      newsletter: 'اشترك في النشرة'
    },
    common: {
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      readMore: 'اقرأ المزيد',
      viewAll: 'عرض الكل'
    }
  },
  en: {
    nav: {
      home: 'Home',
      episodes: 'Episodes',
      guests: 'Guests',
      about: 'About',
      contact: 'Contact',
      language: 'Language'
    },
    hero: {
      title: 'QAD Podcast',
      tagline: 'History In One Page',
      mission: 'Deep conversations with influential historical and contemporary figures, preserving and transmitting knowledge to future generations.',
      watchYoutube: 'Watch on YouTube',
      latestEpisode: 'Latest Episode',
      subscribe: 'Subscribe'
    },
    episodes: {
      title: 'Episodes Archive',
      subtitle: 'Every conversation, preserved like pages of history',
      filter: {
        all: 'All',
        season: 'Season',
        guest: 'Guest',
        theme: 'Theme'
      },
      watch: 'Watch',
      listen: 'Listen',
      episode: 'Episode',
      duration: 'Duration',
      date: 'Date',
      chapters: 'Chapters',
      share: 'Share',
      next: 'Next',
      previous: 'Previous'
    },
    guests: {
      title: 'Our Guests',
      subtitle: 'Distinguished figures in history, culture, and science',
      episodes: 'Episodes',
      bio: 'Biography',
      highlights: 'Highlights',
      quotes: 'Quotes'
    },
    about: {
      title: 'About QAD',
      subtitle: 'Our Journey Story',
      story: 'QAD Podcast was founded in 2020 with the mission of preserving and spreading Kurdish history and culture. We believe in the power of dialogue to transmit knowledge and ideas to future generations.',
      foundation: 'QAD Foundation',
      foundationDesc: 'QAD Podcast is part of the QAD Foundation which works on developing culture and science in Kurdistan and the world.',
      vision: 'Vision',
      visionDesc: 'To be the leading platform for deep and academic dialogue in the region.',
      mission: 'Mission',
      missionDesc: 'Preserving and spreading history and culture through professional conversations with experts.',
      values: 'Values',
      valuesList: ['Integrity', 'Professionalism', 'Respect', 'Innovation']
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'We are ready to hear your ideas',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'Send',
      suggestGuest: 'Suggest a Guest',
      suggestTopic: 'Suggest a Topic',
      success: 'Thank you! Your message has been sent.'
    },
    footer: {
      rights: 'All Rights Reserved',
      foundation: 'QAD Foundation',
      followUs: 'Follow Us',
      newsletter: 'Subscribe to Newsletter'
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      readMore: 'Read More',
      viewAll: 'View All'
    }
  }
};

export const isRTL = (lang: Language): boolean => lang === 'ckb' || lang === 'ar';

export const getDirection = (lang: Language): 'rtl' | 'ltr' => isRTL(lang) ? 'rtl' : 'ltr';

export const getLangName = (lang: Language): string => {
  const names: Record<Language, string> = {
    ckb: 'کوردی',
    ar: 'العربية',
    en: 'English'
  };
  return names[lang];
};
