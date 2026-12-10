export type LanguageCode = 'si' | 'ta' | 'en';

export interface FormEntry {
  id: string;
  language: LanguageCode;
  scriptMark: string;
  title: string;
  nativeSubtitle: string;
  href: string;
}

export interface SectorGroup {
  id: 'public' | 'industry' | 'stakeholder';
  indexLabel: string;
  titles: {
    si: string;
    ta: string;
    en: string;
  };
  description: string;
  forms: FormEntry[];
}

export const LANGUAGE_OPTIONS: Array<{
  code: 'all' | LanguageCode;
  label: string;
  nativeLabel: string;
}> = [
  {code: 'all', label: 'All Languages', nativeLabel: '9 Forms'},
  {code: 'si', label: 'Sinhala', nativeLabel: 'සිංහල'},
  {code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்'},
  {code: 'en', label: 'English', nativeLabel: 'English'},
];

export const SECTOR_GROUPS: SectorGroup[] = [
  {
    id: 'public',
    indexLabel: '01.',
    titles: {
      si: 'මහජන අංශය',
      ta: 'பொதுத்துறை',
      en: 'Public Sector',
    },
    description:
      'For citizens, government institutions, and general public respondents providing regulatory impact feedback.',
    forms: [
      {
        id: 'public-si',
        language: 'si',
        scriptMark: 'සිං',
        title: 'Public Sector – Sinhala',
        nativeSubtitle: 'සිංහල භාෂාව',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSdOm6Rim5KtWj1P3mMZmUJM_AhxoIt_We24_s4AKpTuRpWpAQ/viewform?usp=publish-editor',
      },
      {
        id: 'public-ta',
        language: 'ta',
        scriptMark: 'த',
        title: 'Public Sector – Tamil',
        nativeSubtitle: 'தமிழ் மொழி',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSdbMcpzWgvTxRbpC5isGdUhv_B3QTBIDY676fjakImv0yXwjQ/viewform?usp=publish-editor',
      },
      {
        id: 'public-en',
        language: 'en',
        scriptMark: 'EN',
        title: 'Public Sector – English',
        nativeSubtitle: 'English language',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSeua0DNofh1A5C9ewmpmojyDN5B00vnEHYvfCF11z4EjSdwyA/viewform?usp=header',
      },
    ],
  },
  {
    id: 'industry',
    indexLabel: '02.',
    titles: {
      si: 'කර්මාන්ත අංශය',
      ta: 'தொழிற்துறை',
      en: 'Industry Sector',
    },
    description:
      'For industrial facilities, Environmental Protection License (EPL) holders, and regulated enterprises.',
    forms: [
      {
        id: 'industry-si',
        language: 'si',
        scriptMark: 'සිං',
        title: 'Industry Sector – Sinhala',
        nativeSubtitle: 'සිංහල භාෂාව',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSfJI8kdBBCpVDSlufc6_0ZLiY82Mqt9HQzZ7ssqQs5EZv_Xlw/viewform?usp=publish-editor',
      },
      {
        id: 'industry-ta',
        language: 'ta',
        scriptMark: 'த',
        title: 'Industry Sector – Tamil',
        nativeSubtitle: 'தமிழ் மொழி',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSfgoQJnkXiQeB-hcfqK-U7T6YRzZdotGzOs8-FAUQCJkVL8cQ/viewform?usp=dialog',
      },
      {
        id: 'industry-en',
        language: 'en',
        scriptMark: 'EN',
        title: 'Industry Sector – English',
        nativeSubtitle: 'English language',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSev0IkSfHlIAseMr_DwazlckWpW3_P_w5fnZhIQCpTCSkor2w/viewform?usp=publish-editor',
      },
    ],
  },
  {
    id: 'stakeholder',
    indexLabel: '03.',
    titles: {
      si: 'පාර්ශ්වකරුවන්ගේ අංශය',
      ta: 'பங்குதாரர் பிரிவு',
      en: 'Stakeholder Sector',
    },
    description:
      'For environmental organizations, technical bodies, trade associations, and partner stakeholders.',
    forms: [
      {
        id: 'stakeholder-si',
        language: 'si',
        scriptMark: 'සිං',
        title: 'Stakeholder Sector – Sinhala',
        nativeSubtitle: 'සිංහල භාෂාව',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSczH0JNz5si-ql0K8g9r6V__Z3f4XYpAPoOhOfIKwc9_AKosw/viewform?usp=publish-editor',
      },
      {
        id: 'stakeholder-ta',
        language: 'ta',
        scriptMark: 'த',
        title: 'Stakeholder Sector – Tamil',
        nativeSubtitle: 'தமிழ் மொழி',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSe7XU_6WbH_dA0JaQKSUzzr91RTUpl4kcuFsSBEekxp9dC3XA/viewform?usp=publish-editor',
      },
      {
        id: 'stakeholder-en',
        language: 'en',
        scriptMark: 'EN',
        title: 'Stakeholder Sector – English',
        nativeSubtitle: 'English language',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSfLPBQ2AFSLORQnN3mEg3vRU9_pfNdYUeW6W0Y-22stExX5LA/viewform?usp=publish-editor',
      },
    ],
  },
];
