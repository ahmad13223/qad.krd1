// QAD Podcast - Episodes Data

export interface Episode {
  id: string;
  number: number;
  season: number;
  title: {
    ckb: string;
    ar: string;
    en: string;
  };
  description: {
    ckb: string;
    ar: string;
    en: string;
  };
  guestId: string;
  guestName: {
    ckb: string;
    ar: string;
    en: string;
  };
  date: string;
  duration: string;
  youtubeId: string;
  spotifyUrl?: string;
  applePodcastUrl?: string;
  themes: string[];
  chapters: {
    time: string;
    title: {
      ckb: string;
      ar: string;
      en: string;
    };
  }[];
  thumbnail?: string;
}

export const episodes: Episode[] = [
  {
    id: 'ep-001',
    number: 1,
    season: 1,
    title: {
      ckb: 'ئەلقەی یەکەم - QAD Podcast',
      ar: 'الحلقة الأولى - QAD Podcast',
      en: 'Episode 1 - QAD Podcast'
    },
    description: {
      ckb: 'ئەلقەی یەکەمی پۆدکاستی QAD - گفتوگۆیەکی قووڵ دەربارەی مێژوو و کولتوور.',
      ar: 'الحلقة الأولى من بودكاست QAD - حوار عميق حول التاريخ والثقافة.',
      en: 'First episode of QAD Podcast - A deep conversation about history and culture.'
    },
    guestId: 'guest-001',
    guestName: {
      ckb: 'میوان - ئەلقەی یەکەم',
      ar: 'ضيف - الحلقة الأولى',
      en: 'Guest - Episode 1'
    },
    date: '2024-11-01',
    duration: '8:11',
    youtubeId: 'NjBNyeM3HPo',
    themes: ['history', 'culture', 'kurdistan'],
    chapters: [
      { time: '00:00', title: { ckb: 'پێشەکی', ar: 'مقدمة', en: 'Introduction' } },
      { time: '02:00', title: { ckb: 'گفتوگۆی سەرەکی', ar: 'الحوار الرئيسي', en: 'Main Discussion' } },
      { time: '06:00', title: { ckb: 'کۆتایی', ar: 'الخاتمة', en: 'Conclusion' } }
    ]
  },
  {
    id: 'ep-002',
    number: 2,
    season: 1,
    title: {
      ckb: 'ئەلقەی دووەم - QAD Podcast',
      ar: 'الحلقة الثانية - QAD Podcast',
      en: 'Episode 2 - QAD Podcast'
    },
    description: {
      ckb: 'ئەلقەی دووەمی پۆدکاستی QAD - بەردەوامی گفتوگۆکانمان دەربارەی مێژوو.',
      ar: 'الحلقة الثانية من بودكاست QAD - استمرار حواراتنا حول التاريخ.',
      en: 'Second episode of QAD Podcast - Continuing our conversations about history.'
    },
    guestId: 'guest-002',
    guestName: {
      ckb: 'میوان - ئەلقەی دووەم',
      ar: 'ضيف - الحلقة الثانية',
      en: 'Guest - Episode 2'
    },
    date: '2024-11-15',
    duration: '1:15:00',
    youtubeId: 'YLGS-aJp_iY',
    themes: ['history', 'culture'],
    chapters: [
      { time: '00:00', title: { ckb: 'پێشەکی', ar: 'مقدمة', en: 'Introduction' } },
      { time: '05:00', title: { ckb: 'گفتوگۆی سەرەکی', ar: 'الحوار الرئيسي', en: 'Main Discussion' } },
      { time: '1:10:00', title: { ckb: 'کۆتایی', ar: 'الخاتمة', en: 'Conclusion' } }
    ]
  }
];

export const getEpisodesByTheme = (theme: string): Episode[] =>
  episodes.filter(ep => ep.themes.includes(theme));

export const getEpisodesBySeason = (season: number): Episode[] =>
  episodes.filter(ep => ep.season === season);

export const getEpisodeBySlug = (slug: string): Episode | undefined =>
  episodes.find(ep => ep.id === slug);

export const getLatestEpisode = (): Episode => episodes[0];

export const getAllThemes = (): string[] =>
  [...new Set(episodes.flatMap(ep => ep.themes))];

export const getAllSeasons = (): number[] =>
  [...new Set(episodes.map(ep => ep.season))].sort((a, b) => b - a);
