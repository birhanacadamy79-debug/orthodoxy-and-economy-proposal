import { part1Data } from './part1Data';
import { part2Data } from './part2Data';
import { part3Data } from './part3Data';
import { part4Data } from './part4Data';
import { part5Data } from './part5Data';
import { part6Data } from './part6Data';
import { PillarSummary, ProposalPart } from '../types/proposal';

export const coverMetadata = {
  englishTitle: 'ORTHODOXY AND ECONOMY',
  amharicTitle: 'የኦርቶዶክሳውያን የሥራና የንግድ ትስስር መድረክ',
  motto: '«ንቁ፣ ብቁና ታታሪ ኦርቶዶክስ፤ ለዘመኑ ለዋጅ አገልግሎት!»',
  subtitle: 'ስትራቴጂካዊ ማስተር ፕሮፖዛል እና የአሠራር ንድፍ (ለወደፊት ወደ ዓለም አቀፍ የሚስፋፋ)',
  englishSubtitle: 'Strategic Master Proposal · Future Global Vision',
  scopeLabel: 'ሙሉ ሰነድ፡- ክፍል 1–6 · ምዕራፍ 1–20 + አባሪ',
  details: [
    { label: 'የሰነዱ ሁኔታ', value: 'ረቂቅ — ለአመራር ውይይትና ማጽደቅ የቀረበ' },
    { label: 'የተዘጋጀበት ጊዜ', value: 'ታኅሣሥ 2019 ዓ.ም (ዲሴምበር 2026)' },
    { label: 'አመራር', value: 'ፍቅር፣ ሄኖክ፣ እንዳዓለም፣ ኢየሩሳሌም፣ [የ5ኛው አባል ስም]' },
    { label: 'ዲጂታል መድረክ', value: 'https://ortodoxy-and-economy2.vercel.app', isLink: true },
    { label: 'የአገልግሎት መርሕ', value: 'ያለ ክፍያ በነፃ፤ በታማኝነትና በወንድማማችነት' },
  ],
  traction: [
    { label: 'TikTok ተከታዮች', value: '53,100+', numericValue: 53100, suffix: '+', sub: '609,800+ Likes' },
    { label: 'Telegram ግሩፕ', value: '3,200+', numericValue: 3200, suffix: '+', sub: 'የማኅበረሰቡ እምብርት' },
    { label: 'የ1 ዓመት ግብ', value: '500+', numericValue: 500, suffix: '+', sub: 'የተረጋገጡ ነጋዴዎች' },
    { label: 'የሥልጠና ግብ', value: '600', numericValue: 600, suffix: '', sub: 'በ1 ዓመት የሚያጠናቅቁ' },
  ],
};

export const pillarsOverview: PillarSummary[] = [
  {
    number: 1,
    id: 'pillar-1',
    targetChapterId: 'ch-5',
    title: 'ነጋዴዎች ግንኙነት፣ አምባሳደሮችና ይዘት',
    leader: 'ፍቅር',
    roleSummary: 'የመስክ አምባሳደር መረብ፣ የጥራት መስፈርት፣ ሳምንታዊ የይዘት ቀን መቁጠሪያና የTikTok/Instagram ዕድገት',
    keyOutcome: '30 አምባሳደሮች · 500 ነጋዴዎች',
    sopRange: 'SOP 11',
  },
  {
    number: 2,
    id: 'pillar-2',
    targetChapterId: 'ch-6',
    title: 'የሰው ኃይል፣ ቅጥርና የሙያ አካዳሚ',
    leader: 'ሄኖክ',
    roleSummary: 'የክህሎት አካዳሚ፣ የCVና ቃለ-መጠይቅ ድጋፍ፣ «ሠልጥኖ መቀጠር» እና ለወደፊት የርቀት ሥራ',
    keyOutcome: '600 ሠልጣኞች · 150 የሥራ ዕድሎች',
    sopRange: 'SOP 5 – 8',
  },
  {
    number: 3,
    id: 'pillar-3',
    targetChapterId: 'ch-7',
    title: 'ሚዲያ፣ ቴክኖሎጂና ዲጂታል መድረክ',
    leader: 'እንዳዓለም',
    roleSummary: 'የፕሮዳክሽን ቤት፣ አውቶሜትድ ምዝገባ ቦቶች፣ Brand Kit እና የድረ-ገጽ/ሞባይል ገበያ',
    keyOutcome: '8–15 ሚዲያ ፈቃደኞች · 600 የተረጋገጡ ዝርዝሮች',
    sopRange: 'SOP 1 – 4',
  },
  {
    number: 4,
    id: 'pillar-4',
    targetChapterId: 'ch-8',
    title: 'አቅርቦት ሰንሰለት፣ ጅምላና B2B ንግድ',
    leader: 'ኢየሩሳሌም',
    roleSummary: 'የተረጋገጡ አቅራቢዎች፣ ሳምንታዊ የጅምላ ዋጋ መረጃ፣ RFQ እና ወጪ/ገቢ ትስስር',
    keyOutcome: '100 አቅራቢዎች · 48 የዋጋ መረጃዎች',
    sopRange: 'SOP 9 – 10',
  },
  {
    number: 5,
    id: 'pillar-5',
    targetChapterId: 'ch-9',
    title: 'ሕግ፣ ደህንነት፣ ተገዢነትና ፀረ-ማጭበርበር',
    leader: '[የ5ኛው አባል ስም]',
    roleSummary: '«Zero-Fraud» ፖሊሲ፣ የግል መረጃ ጥበቃ፣ ነፃ የሕግ ምክርና የቅሬታ አያያዝ',
    keyOutcome: '100% ማጣሪያ · 95% ቅሬታ ምላሽ',
    sopRange: 'SOP 12 – 15',
  },
];

export const documentArchitecture = [
  { part: 'ክፍል 1', content: 'ማጠቃለያ፣ መንፈሳዊና ታሪካዊ መሠረት፣ ራዕይ፣ ተልዕኮ፣ እሴቶች፣ የችግርና መፍትሔ ትንተና', audience: 'ሁሉም አንባቢ', targetId: 'part-1' },
  { part: 'ክፍል 2', content: 'ምሰሶ 1 (ተወካዮችና ይዘት) እና ምሰሶ 2 (የሰው ኃይል፣ አካዳሚ)', audience: 'ፍቅር፣ ሄኖክ', targetId: 'part-2' },
  { part: 'ክፍል 3', content: 'ምሰሶ 3 (ሚዲያ፣ ቴክኖሎጂ) እና ምሰሶ 4 (አቅርቦትና ጅምላ ንግድ)', audience: 'እንዳዓለም፣ ኢየሩሳሌም', targetId: 'part-3' },
  { part: 'ክፍል 4', content: 'ምሰሶ 5 (ሕግ፣ ደህንነት፣ ፀረ-ማጭበርበር) እና የ5ቱ ምሰሶዎች ውህደት', audience: '5ኛው አመራር፣ መላው ቡድን', targetId: 'part-4' },
  { part: 'ክፍል 5', content: 'የመስፋፋት ስትራቴጂ (ለወደፊት ዓለም አቀፍ)፣ የዲጂታል ፍኖተ-ካርታ እና የዘላቂነት ሞዴል', audience: 'አመራር፣ አጋሮች', targetId: 'part-5' },
  { part: 'ክፍል 6', content: 'አስተዳደር፣ ሥነ-ምግባር፣ የአደጋ ማትሪክስ፣ የ1 ዓመት ዕቅድ፣ KPI ቅጾች፣ የስምምነት ቻርተር', audience: 'አመራር', targetId: 'part-6' },
];

export const quarterlyChartData = [
  {
    key: 'merchants',
    label: 'የተረጋገጡ ነጋዴዎች',
    unit: 'ነጋዴ',
    values: [
      { q: 'ሩብ 1', label: 'ጥር–መጋቢት', value: 80 },
      { q: 'ሩብ 2', label: 'ሚያዝያ–ሰኔ', value: 200 },
      { q: 'ሩብ 3', label: 'ሐምሌ–መስከረም', value: 350 },
      { q: 'ሩብ 4', label: 'ጥቅምት–ታኅሣሥ', value: 500 },
    ],
  },
  {
    key: 'trainees',
    label: 'ሥልጠና ያጠናቀቁ',
    unit: 'ሠልጣኝ',
    values: [
      { q: 'ሩብ 1', label: 'ጥር–መጋቢት', value: 80 },
      { q: 'ሩብ 2', label: 'ሚያዝያ–ሰኔ', value: 230 },
      { q: 'ሩብ 3', label: 'ሐምሌ–መስከረም', value: 420 },
      { q: 'ሩብ 4', label: 'ጥቅምት–ታኅሣሥ', value: 600 },
    ],
  },
  {
    key: 'jobs',
    label: 'ሥራ ያገኙ',
    unit: 'ሠራተኛ',
    values: [
      { q: 'ሩብ 1', label: 'ጥር–መጋቢት', value: 15 },
      { q: 'ሩብ 2', label: 'ሚያዝያ–ሰኔ', value: 45 },
      { q: 'ሩብ 3', label: 'ሐምሌ–መስከረም', value: 90 },
      { q: 'ሩብ 4', label: 'ጥቅምት–ታኅሣሥ', value: 150 },
    ],
  },
  {
    key: 'suppliers',
    label: 'የተረጋገጡ አቅራቢዎች',
    unit: 'አቅራቢ',
    values: [
      { q: 'ሩብ 1', label: 'ጥር–መጋቢት', value: 30 },
      { q: 'ሩብ 2', label: 'ሚያዝያ–ሰኔ', value: 55 },
      { q: 'ሩብ 3', label: 'ሐምሌ–መስከረም', value: 75 },
      { q: 'ሩብ 4', label: 'ጥቅምት–ታኅሣሥ', value: 100 },
    ],
  },
  {
    key: 'ambassadors',
    label: 'ንቁ አምባሳደሮች',
    unit: 'አምባሳደር',
    values: [
      { q: 'ሩብ 1', label: 'ጥር–መጋቢት', value: 10 },
      { q: 'ሩብ 2', label: 'ሚያዝያ–ሰኔ', value: 16 },
      { q: 'ሩብ 3', label: 'ሐምሌ–መስከረም', value: 23 },
      { q: 'ሩብ 4', label: 'ጥቅምት–ታኅሣሥ', value: 30 },
    ],
  },
];

export const proposalParts: ProposalPart[] = [
  part1Data,
  part2Data,
  part3Data,
  part4Data,
  part5Data,
  part6Data,
];

export const allChapters = proposalParts.flatMap((part) =>
  part.chapters.map((chapter) => ({
    ...chapter,
    partId: part.id,
    partNumber: part.number,
    partTitle: part.title,
  }))
);
