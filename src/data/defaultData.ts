import type { MuseumData } from '../types/museum';
import { BOOKS_DATA } from './books';
import {
  GALLERY_ITEMS,
  MUSEUM_ROOMS,
  PHILOSOPHY_THEMES,
  REFERENCE_SOURCES,
} from './museumAndCulture';
import { QUIZ_QUESTIONS } from './quizQuestions';
import { BIOGRAPHY_CHAPTERS, TIMELINE_EVENTS } from './timelineAndBio';

export const DEFAULT_MUSEUM_DATA: MuseumData = {
  hero: {
    tagline: {
      en: 'The Timeless Legacy of Sinhala Literature',
      si: 'සිංහල සාහිත්‍යයේ අමරණීය උරුමය',
    },
    subtitleEn: 'The Father of Modern Sinhala Literature',
    subtitleSi: 'නූතන සිංහල සාහිත්‍යයේ පුරෝගාමියා',
    intro: {
      en: 'An educational bilingual digital archive honoring the novels, essays, philosophy, and Koggala folk heritage of Lamahewage Martin Wickramasinghe (1890–1976).',
      si: 'ළමාහේවාගේ මාර්ටින් වික්‍රමසිංහයන්ගේ (1890–1976) නවකතා, විචාර ලිපි, දර්ශනය සහ කොග්ගල ජන උරුමය සිහිගන්වන අධ්‍යාපනික ද්විභාෂා ඩිජිටල් සංරක්ෂණාගාරයයි.',
    },
  },
  books: BOOKS_DATA,
  timeline: TIMELINE_EVENTS,
  biography: BIOGRAPHY_CHAPTERS,
  museumRooms: MUSEUM_ROOMS,
  gallery: GALLERY_ITEMS,
  philosophy: PHILOSOPHY_THEMES,
  quiz: QUIZ_QUESTIONS,
  references: REFERENCE_SOURCES,
  lastUpdated: '2026-12-19',
};
