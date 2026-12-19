export type EraId = 'era-1' | 'era-2' | 'era-3' | 'era-4' | 'era-5';

export type AudioMood =
  | 'era-1'
  | 'era-2'
  | 'era-3'
  | 'era-4'
  | 'era-5'
  | 'battle'
  | 'ambient';

export type VisualMode =
  | 'artwork'
  | 'artwork-map'
  | 'territory-map'
  | 'dynasty-chart'
  | 'tactical-battle'
  | 'epilogue';

export type MapStageId =
  | 'van-lang'
  | 'au-lac'
  | 'bac-thuoc'
  | 'dai-viet'
  | 'hong-duc-1471'
  | 'trinh-nguyen'
  | 'nam-tien-gia-dinh'
  | 'dai-nam-ba-ky';

export type BattleId =
  | 'bach-dang-938'
  | 'nhu-nguyet-1077'
  | 'bach-dang-1288'
  | 'chi-lang-1427'
  | 'rach-gam-1785'
  | 'ngoc-hoi-dong-da-1789';

export type DynastyPeriodGroup =
  | 'bac-thuoc'
  | 'thong-nhat'
  | 'phan-tranh'
  | 'can-kim';

export interface GlossaryEntry {
  term: string;
  meaning: string;
}

export interface StoryCitation {
  part: string;
  chapter: string;
  pageLabel: string;
  sourcePage: number;
  verbatimQuote: string;
}

export interface StoryScene {
  id: string;
  index: number;
  eraId: EraId;
  eraLabel: string;
  isHero?: boolean;
  yearLabel: string;
  shortYear: string;
  title: string;
  subtitle: string;
  narrative: string;
  visualMode: VisualMode;
  artworkSrc?: string;
  artworkAlt?: string;
  artworkFocus?: string;
  glossary?: GlossaryEntry[];
  mapStage?: MapStageId;
  mapAsOfYear?: number;
  dynastyFocus?: { group?: 'all' | DynastyPeriodGroup; dynastyId: string };
  battleId?: BattleId;
  featuredEntityIds: string[];
  audioMood: AudioMood;
  citation: StoryCitation;
}

export interface HistoricalEntity {
  id: string;
  name: string;
  title: string;
  era: string;
  years: string;
  avatarSrc: string;
  thumbSrc?: string;
  aliases?: string[];
  roleSummary: string;
  highlights: string[];
  quote: string;
  sourcePage: number;
  citationLabel: string;
}

export interface DynastyRecord {
  id: string;
  name: string;
  nationalTitle: string;
  capital: string;
  startYear: number;
  endYear: number;
  periodGroup: DynastyPeriodGroup;
  keyHighlight: string;
  sourcePage: number;
}

export interface BattlePhase {
  step: number;
  title: string;
  shortLabel?: string;
  tideState: 'high' | 'falling' | 'low';
  summary: string;
  tacticalNote: string;
}

export interface BattleTacticData {
  id: BattleId;
  name: string;
  year: number;
  commander: string;
  opponent: string;
  location: string;
  sourcePage: number;
  citationLabel: string;
  phases: BattlePhase[];
}

export interface EraOverview {
  id: EraId;
  orderRoman: string;
  title: string;
  spanLabel: string;
  chapterCount: number;
  pageRange: string;
  status: 'active' | 'planned';
  summary: string;
}

export interface WorkManifest {
  slug: string;
  title: string;
  author: string;
  sourceScopeLabel: string;
  pageRangeMin: number;
  pageRangeMax: number;
  eras: EraOverview[];
  bibliography: {
    groupA: string[];
    groupB: string[];
  };
}
