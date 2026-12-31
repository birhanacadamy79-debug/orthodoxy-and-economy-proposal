export type BlockType =
  | 'heading'
  | 'paragraph'
  | 'callout'
  | 'table'
  | 'list'
  | 'checklist'
  | 'flow'
  | 'swot'
  | 'stats'
  | 'brandColors'
  | 'orgChart'
  | 'raci'
  | 'riskMatrix'
  | 'weeklyKpiInteractive'
  | 'charterSign'
  | 'references'
  | 'quote';

export interface TableBlock {
  type: 'table';
  title?: string;
  caption?: string;
  headers: string[];
  rows: string[][];
  compact?: boolean;
}

export interface HeadingBlock {
  type: 'heading';
  id?: string;
  level: 3 | 4;
  text: string;
}

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
  dropCap?: boolean;
  muted?: boolean;
}

export interface CalloutBlock {
  type: 'callout';
  title?: string;
  variant?: 'gold' | 'navy' | 'sand';
  text?: string;
  items?: string[];
}

export interface ListBlock {
  type: 'list';
  title?: string;
  ordered?: boolean;
  items: string[];
}

export interface ChecklistBlock {
  type: 'checklist';
  id: string;
  title?: string;
  subtitle?: string;
  items: string[];
  footnote?: string;
}

export interface FlowBlock {
  type: 'flow';
  title?: string;
  steps: string[];
  vertical?: boolean;
  caption?: string;
}

export interface SwotBlock {
  type: 'swot';
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface StatsBlock {
  type: 'stats';
  items: { label: string; value: string; note?: string }[];
}

export interface BrandColorsBlock {
  type: 'brandColors';
  items: { name: string; hex: string; role: string; darkText?: boolean }[];
}

export interface OrgChartBlock {
  type: 'orgChart';
  title: string;
  root: string;
  note?: string;
  branches: { label: string; sub?: string[]; count?: string }[];
}

export interface RaciBlock {
  type: 'raci';
  legend: string;
  headers: string[];
  rows: { task: string; values: string[] }[];
}

export interface RiskMatrixBlock {
  type: 'riskMatrix';
  title?: string;
  note?: string;
  rows: {
    risk: string;
    likelihood: number;
    impact: number;
    score: number;
    level: 'high' | 'medium' | 'low';
    mitigation: string;
    owner: string;
  }[];
}

export interface WeeklyKpiInteractiveBlock {
  type: 'weeklyKpiInteractive';
}

export interface CharterSignBlock {
  type: 'charterSign';
  signatories: { index: number; name: string; role: string }[];
  witnesses: string[];
}

export interface ReferencesBlock {
  type: 'references';
  title?: string;
  items: { id: string; text: string; url?: string }[];
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  attribution?: string;
}

export type ProposalBlock =
  | HeadingBlock
  | ParagraphBlock
  | CalloutBlock
  | TableBlock
  | ListBlock
  | ChecklistBlock
  | FlowBlock
  | SwotBlock
  | StatsBlock
  | BrandColorsBlock
  | OrgChartBlock
  | RaciBlock
  | RiskMatrixBlock
  | WeeklyKpiInteractiveBlock
  | CharterSignBlock
  | ReferencesBlock
  | QuoteBlock;

export interface ProposalChapter {
  id: string;
  number: string;
  title: string;
  englishTitle?: string;
  pages: string;
  summary: string;
  pillarBadge?: string;
  blocks: ProposalBlock[];
}

export interface ProposalPart {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  pages: string;
  primaryAudience: string;
  chapters: ProposalChapter[];
}

export interface PillarSummary {
  number: number;
  id: string;
  targetChapterId: string;
  title: string;
  leader: string;
  roleSummary: string;
  keyOutcome: string;
  sopRange: string;
}
