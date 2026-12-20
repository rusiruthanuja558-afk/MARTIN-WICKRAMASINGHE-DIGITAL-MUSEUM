import type { Book, BookGenre, Language, MuseumData, QuizDifficulty, QuizQuestion, SearchResult } from '../types/museum';

export type BookSortOption = 'year-asc' | 'year-desc' | 'title-en' | 'title-si';

export function filterAndSortBooks(
  books: Book[],
  options: {
    query?: string;
    genre?: BookGenre | 'All';
    sort?: BookSortOption;
  },
): Book[] {
  const query = (options.query ?? '').trim().toLowerCase();
  const genre = options.genre ?? 'All';
  const sort = options.sort ?? 'year-asc';

  const filtered = books.filter((book) => {
    if (genre !== 'All' && book.genre !== genre) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = [
      book.titleEn,
      book.titleSi,
      book.genre,
      String(book.year),
      book.summary.en,
      book.summary.si,
      book.significance.en,
      book.significance.si,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sort) {
      case 'year-desc':
        return b.year - a.year || a.titleEn.localeCompare(b.titleEn);
      case 'title-en':
        return a.titleEn.localeCompare(b.titleEn);
      case 'title-si':
        return a.titleSi.localeCompare(b.titleSi, 'si');
      case 'year-asc':
      default:
        return a.year - b.year || a.titleEn.localeCompare(b.titleEn);
    }
  });

  return sorted;
}

export function getRelatedBooks(books: Book[], target: Book): Book[] {
  const byId = new Map(books.map((b) => [b.id, b]));
  const direct = target.relatedIds
    .map((id) => byId.get(id))
    .filter((item): item is Book => item !== undefined)
    .filter((item) => item.id !== target.id);

  if (direct.length >= 3) {
    return direct.slice(0, 3);
  }

  const fallback = books.filter(
    (b) => b.id !== target.id && !direct.some((d) => d.id === b.id) && b.genre === target.genre,
  );
  return [...direct, ...fallback].slice(0, 3);
}

export function globalSearch(data: MuseumData, rawQuery: string, lang: Language): SearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const results: SearchResult[] = [];

  const scoreText = (title: string, body: string): number => {
    const t = title.toLowerCase();
    const b = body.toLowerCase();
    if (t === query) return 100;
    if (t.startsWith(query)) return 80;
    if (t.includes(query)) return 60;
    if (b.includes(query)) return 30;
    return 0;
  };

  for (const book of data.books) {
    const title = lang === 'si' ? `${book.titleSi} — ${book.titleEn}` : `${book.titleEn} — ${book.titleSi}`;
    const body = `${book.genre} ${book.year} ${book.summary.en} ${book.summary.si} ${book.significance.en} ${book.significance.si}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `book-${book.id}`,
        type: 'book',
        title: lang === 'si' ? book.titleSi : book.titleEn,
        subtitle: `${book.year} · ${book.genre}`,
        snippet: lang === 'si' ? book.summary.si : book.summary.en,
        sectionId: 'library',
        targetId: book.id,
        score: score + 10,
      });
    }
  }

  for (const ev of data.timeline) {
    const title = `${ev.year} · ${lang === 'si' ? ev.title.si : ev.title.en}`;
    const body = `${ev.title.en} ${ev.title.si} ${ev.description.en} ${ev.description.si} ${ev.details.en} ${ev.details.si}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `tl-${ev.id}`,
        type: 'timeline',
        title: lang === 'si' ? ev.title.si : ev.title.en,
        subtitle: `${ev.dateLabel ?? ev.year}`,
        snippet: lang === 'si' ? ev.description.si : ev.description.en,
        sectionId: 'timeline',
        targetId: ev.id,
        score,
      });
    }
  }

  for (const chapter of data.biography) {
    const title = lang === 'si' ? chapter.title.si : chapter.title.en;
    const body = `${chapter.title.en} ${chapter.title.si} ${chapter.summary.en} ${chapter.summary.si} ${chapter.paragraphs.en.join(' ')} ${chapter.paragraphs.si.join(' ')}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `bio-${chapter.id}`,
        type: 'biography',
        title,
        subtitle: chapter.period,
        snippet: lang === 'si' ? chapter.summary.si : chapter.summary.en,
        sectionId: 'biography',
        targetId: chapter.id,
        score,
      });
    }
  }

  for (const room of data.museumRooms) {
    const title = lang === 'si' ? room.title.si : room.title.en;
    const artifactText = room.artifacts
      .map((a) => `${a.name.en} ${a.name.si} ${a.description.en} ${a.description.si}`)
      .join(' ');
    const body = `${room.title.en} ${room.title.si} ${room.description.en} ${room.description.si} ${artifactText}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `room-${room.id}`,
        type: 'museum',
        title,
        subtitle: lang === 'si' ? room.subtitle.si : room.subtitle.en,
        snippet: lang === 'si' ? room.description.si : room.description.en,
        sectionId: 'museum',
        targetId: room.id,
        score,
      });
    }
  }

  for (const item of data.gallery) {
    const title = lang === 'si' ? item.title.si : item.title.en;
    const body = `${item.title.en} ${item.title.si} ${item.category} ${item.caption.en} ${item.caption.si} ${item.attribution}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `gal-${item.id}`,
        type: 'gallery',
        title,
        subtitle: `${item.category} · ${item.yearLabel}`,
        snippet: lang === 'si' ? item.caption.si : item.caption.en,
        sectionId: 'gallery',
        targetId: item.id,
        score: score - 5,
      });
    }
  }

  for (const theme of data.philosophy) {
    const title = lang === 'si' ? theme.title.si : theme.title.en;
    const body = `${theme.title.en} ${theme.title.si} ${theme.summary.en} ${theme.summary.si} ${theme.analysis.en} ${theme.analysis.si} ${theme.connectedWorks.join(' ')}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `phil-${theme.id}`,
        type: 'philosophy',
        title,
        subtitle: theme.connectedWorks.join(' · '),
        snippet: lang === 'si' ? theme.summary.si : theme.summary.en,
        sectionId: 'philosophy',
        targetId: theme.id,
        score: score - 5,
      });
    }
  }

  for (const ref of data.references) {
    const title = lang === 'si' ? ref.title.si : ref.title.en;
    const body = `${ref.title.en} ${ref.title.si} ${ref.organization} ${ref.description.en} ${ref.description.si} ${ref.url}`;
    const score = scoreText(title, body);
    if (score > 0) {
      results.push({
        id: `ref-${ref.id}`,
        type: 'reference',
        title,
        subtitle: ref.organization,
        snippet: lang === 'si' ? ref.description.si : ref.description.en,
        sectionId: 'references',
        targetId: ref.id,
        score: score - 10,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, 24);
}

export function filterQuizQuestions(
  questions: QuizQuestion[],
  difficulty: QuizDifficulty | 'all',
): QuizQuestion[] {
  if (difficulty === 'all') {
    return questions;
  }
  return questions.filter((q) => q.difficulty === difficulty);
}

export function computeQuizSummary(
  questions: QuizQuestion[],
  answers: Record<string, number>,
): {
  answered: number;
  correct: number;
  total: number;
  accuracyPercent: number;
  progressPercent: number;
  tier: 'scholar' | 'enthusiast' | 'explorer';
} {
  const total = questions.length;
  let answered = 0;
  let correct = 0;

  for (const q of questions) {
    if (Object.prototype.hasOwnProperty.call(answers, q.id)) {
      answered += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
      }
    }
  }

  const accuracyPercent = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  const progressPercent = total > 0 ? Math.round((answered / total) * 100) : 0;

  const finalPercent = total > 0 ? (correct / total) * 100 : 0;
  const tier = finalPercent >= 80 ? 'scholar' : finalPercent >= 50 ? 'enthusiast' : 'explorer';

  return {
    answered,
    correct,
    total,
    accuracyPercent,
    progressPercent,
    tier,
  };
}

export function validateBookInput(book: Partial<Book>): string | null {
  if (!book.titleEn?.trim()) return 'English title is required.';
  if (!book.titleSi?.trim()) return 'Sinhala title is required.';
  if (!book.year || !Number.isInteger(book.year) || book.year < 1890 || book.year > 2100) {
    return 'Publication year must be a valid integer between 1890 and 2100.';
  }
  if (!book.summary?.en?.trim() || !book.summary?.si?.trim()) {
    return 'Both English and Sinhala summaries are required.';
  }
  return null;
}

export function slugifyId(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `item-${Date.now()}`
  );
}
