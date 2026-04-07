export interface MonthTheme {
  name: string;
  accentColor: string;
  accentDark: string;
  gradientStart: string;
  gradientEnd: string;
  heroImage: string; // path in /public/images/
  tagline: string;
}

export const MONTH_THEMES: MonthTheme[] = [
  {
    name: 'January',
    accentColor: '#2196F3',
    accentDark: '#1565C0',
    gradientStart: '#E3F2FD',
    gradientEnd: '#BBDEFB',
    heroImage: '/images/january.jpg',
    tagline: 'New Beginnings',
  },
  {
    name: 'February',
    accentColor: '#E91E63',
    accentDark: '#AD1457',
    gradientStart: '#FCE4EC',
    gradientEnd: '#F8BBD0',
    heroImage: '/images/february.jpg',
    tagline: 'Love in Bloom',
  },
  {
    name: 'March',
    accentColor: '#4CAF50',
    accentDark: '#2E7D32',
    gradientStart: '#E8F5E9',
    gradientEnd: '#C8E6C9',
    heroImage: '/images/march.jpg',
    tagline: 'Spring Awakens',
  },
  {
    name: 'April',
    accentColor: '#9C27B0',
    accentDark: '#6A1B9A',
    gradientStart: '#F3E5F5',
    gradientEnd: '#E1BEE7',
    heroImage: '/images/april.jpg',
    tagline: 'April Showers',
  },
  {
    name: 'May',
    accentColor: '#FFC107',
    accentDark: '#F57F17',
    gradientStart: '#FFF8E1',
    gradientEnd: '#FFECB3',
    heroImage: '/images/may.jpg',
    tagline: 'Sunshine Days',
  },
  {
    name: 'June',
    accentColor: '#009688',
    accentDark: '#00695C',
    gradientStart: '#E0F2F1',
    gradientEnd: '#B2DFDB',
    heroImage: '/images/june.jpg',
    tagline: 'Ocean Breeze',
  },
  {
    name: 'July',
    accentColor: '#FF5722',
    accentDark: '#BF360C',
    gradientStart: '#FBE9E7',
    gradientEnd: '#FFCCBC',
    heroImage: '/images/july.jpg',
    tagline: 'Summer Heat',
  },
  {
    name: 'August',
    accentColor: '#FF9800',
    accentDark: '#E65100',
    gradientStart: '#FFF3E0',
    gradientEnd: '#FFE0B2',
    heroImage: '/images/august.jpg',
    tagline: 'Golden Hours',
  },
  {
    name: 'September',
    accentColor: '#795548',
    accentDark: '#4E342E',
    gradientStart: '#EFEBE9',
    gradientEnd: '#D7CCC8',
    heroImage: '/images/september.jpg',
    tagline: 'Autumn Arrives',
  },
  {
    name: 'October',
    accentColor: '#BF360C',
    accentDark: '#8B1A04',
    gradientStart: '#FBE9E7',
    gradientEnd: '#FFAB91',
    heroImage: '/images/october.jpg',
    tagline: 'Fall Colours',
  },
  {
    name: 'November',
    accentColor: '#880E4F',
    accentDark: '#560027',
    gradientStart: '#FCE4EC',
    gradientEnd: '#F48FB1',
    heroImage: '/images/november.jpg',
    tagline: 'Cozy Warmth',
  },
  {
    name: 'December',
    accentColor: '#1A237E',
    accentDark: '#0D1642',
    gradientStart: '#E8EAF6',
    gradientEnd: '#C5CAE9',
    heroImage: '/images/december.jpg',
    tagline: 'Winter Wonder',
  },
];

export function getMonthTheme(month: number): MonthTheme {
  return MONTH_THEMES[month];
}
