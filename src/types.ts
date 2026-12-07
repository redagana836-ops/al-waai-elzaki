export type Lang = 'ar' | 'en';

export type SectorId =
  | 'education'
  | 'research'
  | 'media'
  | 'deepfake'
  | 'cybersecurity'
  | 'privacy';

export type PageRoute =
  | { page: 'home' }
  | { page: 'sectors' }
  | { page: 'sector'; sectorId: SectorId; highlightId?: string }
  | { page: 'search'; initialQuery?: string }
  | { page: 'chatbot' }
  | { page: 'smart-scale' }
  | { page: 'library' }
  | { page: 'reports' }
  | { page: 'quiz' }
  | { page: 'journey'; lessonIndex?: number }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'support' }
  | { page: 'auth'; mode?: 'login' | 'signup' };

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type ContentCategory = 'risk' | 'control' | 'example';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface VideoSubtitleCue {
  startSec: number;
  endSec: number;
  ar: string;
  en: string;
}

export interface VideoModalData {
  title: BilingualText;
  durationLabel: string;
  durationSeconds: number;
  thumbnail: string;
  sourceLabel: BilingualText;
  sourceUrl: string;
  summaryPoints: BilingualText[];
  transcript: BilingualText;
  subtitles: VideoSubtitleCue[];
}

export interface SectorRoleItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
}

export interface SectorRiskItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  exampleType: 'documented' | 'illustrative';
  exampleText: BilingualText;
  exampleSource?: BilingualText;
  exampleUrl?: string;
  potentialHarm: BilingualText;
  difficulty: DifficultyLevel;
  keywords: string[];
}

export interface SectorControlItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  steps: [BilingualText, BilingualText, BilingualText];
  practicalExample: BilingualText;
  difficulty: DifficultyLevel;
  keywords: string[];
}

export interface SectorCaseStudy {
  title: BilingualText;
  summary: BilingualText;
  sourceName: BilingualText;
  sourceUrl: string;
}

export interface FAQItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface SourceLink {
  title: BilingualText;
  publisher: BilingualText;
  url: string;
}

export interface SectorData {
  id: SectorId;
  name: BilingualText;
  shortDesc: BilingualText;
  image: string;
  accentColor: string;
  introParagraphs: [BilingualText, BilingualText];
  roles: SectorRoleItem[];
  risks: SectorRiskItem[];
  controls: SectorControlItem[];
  caseStudy: SectorCaseStudy;
  faqs: FAQItem[];
  goldenTip: BilingualText;
  sources: SourceLink[];
  whenToUse: {
    appropriate: BilingualText[];
    avoid: BilingualText[];
  };
  video: VideoModalData;
}

export interface InternationalDoc {
  id: string;
  issuer: 'UNESCO' | 'UN' | 'EU';
  issuerLabel: BilingualText;
  year: string;
  title: BilingualText;
  summary: BilingualText;
  principles: BilingualText[];
  studentApplication: BilingualText;
  officialUrl: string;
  citationAr: string;
  citationEn: string;
}

export interface LibraryPresentation {
  id: string;
  title: BilingualText;
  audience: BilingualText;
  duration: BilingualText;
  coreIdea: BilingualText;
  slidesOutline: BilingualText[];
  practicalExample: BilingualText;
  referenceTitle: BilingualText;
  referenceUrl: string;
}

export interface LibraryInfographic {
  id: string;
  title: BilingualText;
  focus: BilingualText;
  coreIdea: BilingualText;
  steps: BilingualText[];
  example: BilingualText;
  referenceTitle: BilingualText;
  referenceUrl: string;
}

export interface LibraryVideo {
  id: string;
  title: BilingualText;
  publisher: BilingualText;
  description: BilingualText;
  watchUrl: string;
  coreIdea: BilingualText;
  keyTakeaways: BilingualText[];
}

export interface QuizScenario {
  id: string;
  topic: BilingualText;
  scenario: BilingualText;
  question: BilingualText;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: BilingualText;
    isCorrect: boolean;
    wrongRisk?: BilingualText;
  }[];
  correctExplanation: BilingualText;
}

export interface GlossaryTerm {
  id: string;
  termEn: string;
  termAr: string;
  definition: BilingualText;
  example: BilingualText;
}

export interface JourneyLesson {
  id: string;
  index: number;
  title: BilingualText;
  subtitle: BilingualText;
  diagramType:
    | 'mindmap'
    | 'ai-scope'
    | 'ml-pipeline'
    | 'neural-net'
    | 'transformer'
    | 'llm-scale'
    | 'token-lab'
    | 'glossary'
    | 'journey-quiz';
  sections: {
    heading: BilingualText;
    body: BilingualText;
  }[];
  keyTakeaway: BilingualText;
}

export interface SearchEntry {
  id: string;
  sectorId: SectorId;
  sectorName: BilingualText;
  type: ContentCategory;
  difficulty: DifficultyLevel;
  title: BilingualText;
  snippet: BilingualText;
  keywords: string[];
  route: PageRoute;
}
