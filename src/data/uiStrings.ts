import type { BookGenre, GalleryCategory, Language } from '../types/museum';

export const BOOK_GENRES: BookGenre[] = [
  'Novels',
  'Short Stories',
  "Children's Literature",
  'Autobiography',
  'Literary Criticism',
  'Science',
  'Philosophy',
  'Culture',
  'History',
  'Travel',
];

export const GENRE_LABELS: Record<BookGenre, { en: string; si: string }> = {
  Novels: { en: 'Novels', si: 'නවකතා' },
  'Short Stories': { en: 'Short Stories', si: 'කෙටිකතා' },
  "Children's Literature": { en: "Children's Literature", si: 'ළමා සාහිත්‍යය' },
  Autobiography: { en: 'Autobiography', si: 'ස්වයං චරිතාපදාන' },
  'Literary Criticism': { en: 'Literary Criticism', si: 'සාහිත්‍ය විචාර' },
  Science: { en: 'Science', si: 'විද්‍යාව' },
  Philosophy: { en: 'Philosophy', si: 'දර්ශනය' },
  Culture: { en: 'Culture', si: 'සංස්කෘතිය' },
  History: { en: 'History', si: 'ඉතිහාසය' },
  Travel: { en: 'Travel', si: 'සංචාරක සටහන්' },
};

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Portraits',
  'Childhood',
  'Family',
  'Literary Career',
  'Books',
  'Koggala',
  'Museum',
  'Historical Photographs',
  'Awards',
  'Manuscripts',
];

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, { en: string; si: string }> = {
  Portraits: { en: 'Portraits', si: 'ආලේඛ්‍ය ඡායාරූප' },
  Childhood: { en: 'Childhood', si: 'ළමා විය' },
  Family: { en: 'Family', si: 'පවුල' },
  'Literary Career': { en: 'Literary Career', si: 'සාහිත්‍ය දිවිය' },
  Books: { en: 'Books', si: 'කෘති' },
  Koggala: { en: 'Koggala', si: 'කොග්ගල' },
  Museum: { en: 'Museum', si: 'කෞතුකාගාරය' },
  'Historical Photographs': { en: 'Historical Photographs', si: 'ඓතිහාසික ඡායාරූප' },
  Awards: { en: 'Awards', si: 'සම්මාන' },
  Manuscripts: { en: 'Manuscripts', si: 'අත්පිටපත්' },
};

export const NAV_LABELS: Record<string, { en: string; si: string }> = {
  home: { en: 'Home', si: 'මුල් පිටුව' },
  biography: { en: 'Biography', si: 'ජීවිත කතාව' },
  timeline: { en: 'Life Timeline', si: 'ජීවන කාලරේඛාව' },
  works: { en: 'Literary Works', si: 'සාහිත්‍ය කෘති' },
  library: { en: 'Digital Library', si: 'ඩිජිටල් පුස්තකාලය' },
  trilogy: { en: 'Famous Trilogy', si: 'තුන් ඈඳුතු නවකතා' },
  madol: { en: 'Madol Doova', si: 'මඩොල් දූව' },
  museum: { en: 'Museum', si: 'කෞතුකාගාරය' },
  gallery: { en: 'Gallery', si: 'ඡායාරූප' },
  heritage: { en: 'Heritage', si: 'සංස්කෘතික උරුමය' },
  philosophy: { en: 'Philosophy', si: 'දර්ශනය' },
  quiz: { en: 'Literary Quiz', si: 'ප්‍රශ්නාවලිය' },
  references: { en: 'References', si: 'මූලාශ්‍ර' },
  about: { en: 'About', si: 'වෙබ් අඩවිය ගැන' },
  admin: { en: 'Curator Studio', si: 'පරිපාලන පුවරුව' },
};

export function t(lang: Language, text: { en: string; si: string }): string {
  return lang === 'si' ? text.si : text.en;
}
