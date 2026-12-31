export interface AccentTheme {
  id: string;
  solid: string;
  solidHover: string;
  softBg: string;
  border: string;
  text: string;
  badgeText: string;
  gradientFrom: string;
  gradientTo: string;
}

export const pillarThemes: Record<number, AccentTheme> = {
  // 1: ፍቅር — Crimson / Terracotta Rose
  1: {
    id: 'crimson',
    solid: '#9E2A2B',
    solidHover: '#822223',
    softBg: '#FDF2F2',
    border: '#F0C7C7',
    text: '#822223',
    badgeText: '#FFFFFF',
    gradientFrom: '#9E2A2B',
    gradientTo: '#C44536',
  },
  // 2: ሄኖክ — Deep Emerald / Forest Teal
  2: {
    id: 'emerald',
    solid: '#0F6B5B',
    solidHover: '#0B5447',
    softBg: '#EFFAF7',
    border: '#B7E2D6',
    text: '#0B5447',
    badgeText: '#FFFFFF',
    gradientFrom: '#0F6B5B',
    gradientTo: '#1A8C78',
  },
  // 3: እንዳዓለም — Royal Indigo / Cobalt
  3: {
    id: 'indigo',
    solid: '#2548A8',
    solidHover: '#1C3887',
    softBg: '#F0F4FE',
    border: '#C5D5FA',
    text: '#1C3887',
    badgeText: '#FFFFFF',
    gradientFrom: '#2548A8',
    gradientTo: '#3D68D6',
  },
  // 4: ኢየሩሳሌም — Burnished Amber / Ochre
  4: {
    id: 'amber',
    solid: '#B45309',
    solidHover: '#92400E',
    softBg: '#FEF7EB',
    border: '#F3D4A3',
    text: '#92400E',
    badgeText: '#FFFFFF',
    gradientFrom: '#B45309',
    gradientTo: '#D97706',
  },
  // 5: [የ5ኛው አባል] — Deep Royal Plum
  5: {
    id: 'plum',
    solid: '#6B2D6C',
    solidHover: '#532154',
    softBg: '#F9F2FA',
    border: '#E0C3E1',
    text: '#532154',
    badgeText: '#FFFFFF',
    gradientFrom: '#6B2D6C',
    gradientTo: '#8D3E8E',
  },
};

export const partThemes: Record<string, AccentTheme> = {
  'part-1': {
    id: 'navy',
    solid: '#0F2942',
    solidHover: '#173B5E',
    softBg: '#F0F5FA',
    border: '#C6D6E8',
    text: '#0F2942',
    badgeText: '#FFFFFF',
    gradientFrom: '#0F2942',
    gradientTo: '#1E4C78',
  },
  'part-2': pillarThemes[1], // Crimson (Fikir) & Henok
  'part-3': pillarThemes[3], // Indigo (Andualem) & Iyerusalem
  'part-4': pillarThemes[5], // Plum (Legal / Integration)
  'part-5': pillarThemes[2], // Emerald (Global expansion & sustainability)
  'part-6': pillarThemes[4], // Amber (Governance, Risk, Roadmap & Charter)
};

export const chartMetricThemes: Record<string, AccentTheme> = {
  merchants: pillarThemes[1],   // Crimson
  trainees: pillarThemes[2],    // Emerald
  jobs: pillarThemes[3],        // Indigo
  suppliers: pillarThemes[4],   // Amber
  ambassadors: pillarThemes[5], // Plum
};

export const tractionColors = [
  { border: '#C44536', text: '#F7B5AD', iconBg: '#9E2A2B' }, // TikTok — Crimson
  { border: '#2563EB', text: '#B9D0FF', iconBg: '#1D4ED8' }, // Telegram — Cobalt
  { border: '#10B981', text: '#A7F3D0', iconBg: '#0F6B5B' }, // Merchants — Emerald
  { border: '#E5B02B', text: '#FDE68A', iconBg: '#B45309' }, // Trainees — Amber/Gold
];

export const chapterAccentMap: Record<string, AccentTheme> = {
  'ch-1': partThemes['part-1'],
  'ch-2': partThemes['part-1'],
  'ch-3': partThemes['part-1'],
  'ch-4': partThemes['part-1'],
  'ch-5': pillarThemes[1], // Fikir
  'ch-6': pillarThemes[2], // Henok
  'ch-7': pillarThemes[3], // Andualem
  'ch-8': pillarThemes[4], // Iyerusalem
  'ch-9': pillarThemes[5], // Legal
  'ch-10': partThemes['part-4'],
  'ch-11': pillarThemes[2],
  'ch-12': pillarThemes[3],
  'ch-13': pillarThemes[4],
  'ch-14': partThemes['part-6'],
  'ch-15': partThemes['part-6'],
  'ch-16': pillarThemes[1],
  'ch-17': pillarThemes[1],
  'ch-18': pillarThemes[2],
  'ch-19': pillarThemes[3],
  'ch-20': pillarThemes[4],
};
