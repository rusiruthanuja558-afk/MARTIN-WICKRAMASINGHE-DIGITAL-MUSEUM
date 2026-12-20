export type Language = 'en' | 'si';

export interface BilingualText {
  en: string;
  si: string;
}

export type BookGenre =
  | 'Novels'
  | 'Short Stories'
  | "Children's Literature"
  | 'Autobiography'
  | 'Literary Criticism'
  | 'Science'
  | 'Philosophy'
  | 'Culture'
  | 'History'
  | 'Travel';

export interface Book {
  id: string;
  titleSi: string;
  titleEn: string;
  year: number;
  genre: BookGenre;
  summary: BilingualText;
  significance: BilingualText;
  pagesNote?: string;
  publisherNote: BilingualText;
  readingUrl: string;
  sourceLabel: string;
  relatedIds: string[];
  clothColor: string;
  featured?: boolean;
  isTrilogy?: boolean;
  trilogyOrder?: number;
}

export interface TimelineEvent {
  id: string;
  year: number;
  dateLabel?: string;
  title: BilingualText;
  description: BilingualText;
  details: BilingualText;
  era: 'early-life' | 'journalism' | 'major-works' | 'later-years';
  imageKey?: ImageAssetKey;
  imageKind?: 'archival-photo' | 'artistic-visualization' | 'archival-reference';
  caption?: BilingualText;
  sourceNote?: string;
}

export interface BiographyChapter {
  id: string;
  number: string;
  title: BilingualText;
  period: string;
  summary: BilingualText;
  paragraphs: {
    en: string[];
    si: string[];
  };
  marginNote?: BilingualText;
}

export interface MuseumArtifact {
  id: string;
  accession: string;
  name: BilingualText;
  description: BilingualText;
  material: BilingualText;
  origin: BilingualText;
}

export interface MuseumRoom {
  id: string;
  number: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  imageKey: ImageAssetKey;
  imageKind: 'archival-photo' | 'artistic-visualization' | 'archival-reference';
  imageCaption: BilingualText;
  artifacts: MuseumArtifact[];
}

export type GalleryCategory =
  | 'Portraits'
  | 'Childhood'
  | 'Family'
  | 'Literary Career'
  | 'Books'
  | 'Koggala'
  | 'Museum'
  | 'Historical Photographs'
  | 'Awards'
  | 'Manuscripts';

export interface GalleryItem {
  id: string;
  title: BilingualText;
  category: GalleryCategory;
  yearLabel: string;
  caption: BilingualText;
  attribution: string;
  sourceUrl: string;
  mediaType: 'archival-photo' | 'artistic-visualization' | 'archival-reference';
  imageKey?: ImageAssetKey;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface PhilosophyTheme {
  id: string;
  number: string;
  title: BilingualText;
  summary: BilingualText;
  analysis: BilingualText;
  connectedWorks: string[];
}

export type QuizDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface QuizQuestion {
  id: string;
  difficulty: QuizDifficulty;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  sourceNote: string;
}

export interface ReferenceSource {
  id: string;
  title: BilingualText;
  organization: string;
  url: string;
  description: BilingualText;
  category: 'official-trust' | 'national-archive' | 'academic' | 'multimedia';
}

export interface HeroBannerConfig {
  tagline: BilingualText;
  subtitleEn: string;
  subtitleSi: string;
  intro: BilingualText;
}

export interface MuseumData {
  hero: HeroBannerConfig;
  books: Book[];
  timeline: TimelineEvent[];
  biography: BiographyChapter[];
  museumRooms: MuseumRoom[];
  gallery: GalleryItem[];
  philosophy: PhilosophyTheme[];
  quiz: QuizQuestion[];
  references: ReferenceSource[];
  lastUpdated: string;
}

export type ImageAssetKey =
  | 'mw_portrait_authentic'
  | 'mw_house_authentic'
  | 'mw_grounds_authentic'
  | 'mw_yuganthaya_authentic'
  | 'koggala_madol_authentic'
  | 'koggala_lake_authentic'
  | 'koggala_mangroves_authentic'
  | 'hero_koggala_lake'
  | 'ancestral_walauwa_museum'
  | 'madol_doova_island'
  | 'antique_sinhala_manuscript'
  | 'sri_lankan_folk_artifacts'
  | 'koggala_coastal_heritage';

export interface SearchResult {
  id: string;
  type: 'book' | 'timeline' | 'biography' | 'museum' | 'gallery' | 'philosophy' | 'reference';
  title: string;
  subtitle: string;
  snippet: string;
  sectionId: string;
  targetId?: string;
  score: number;
}
