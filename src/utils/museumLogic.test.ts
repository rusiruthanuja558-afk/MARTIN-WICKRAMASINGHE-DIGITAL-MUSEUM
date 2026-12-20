import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_MUSEUM_DATA } from '../data/defaultData';
import {
  computeQuizSummary,
  filterAndSortBooks,
  filterQuizQuestions,
  getRelatedBooks,
  globalSearch,
  validateBookInput,
} from './museumLogic';

test('filterAndSortBooks filters by genre and query and sorts accurately', () => {
  const novels = filterAndSortBooks(DEFAULT_MUSEUM_DATA.books, { genre: 'Novels', sort: 'year-asc' });
  assert.ok(novels.length >= 8);
  assert.equal(novels[0].id, 'leela');
  assert.equal(novels[0].year, 1914);

  const desc = filterAndSortBooks(DEFAULT_MUSEUM_DATA.books, { genre: 'Novels', sort: 'year-desc' });
  assert.equal(desc[0].id, 'bavatharanaya');
  assert.equal(desc[0].year, 1973);

  const bySinhala = filterAndSortBooks(DEFAULT_MUSEUM_DATA.books, { query: 'මඩොල්' });
  assert.equal(bySinhala.length, 1);
  assert.equal(bySinhala[0].id, 'madol-doova');

  const empty = filterAndSortBooks(DEFAULT_MUSEUM_DATA.books, { query: 'nonexistent-xyz-book' });
  assert.equal(empty.length, 0);
});

test('getRelatedBooks resolves verified relations without duplicates or self-reference', () => {
  const gamperaliya = DEFAULT_MUSEUM_DATA.books.find((b) => b.id === 'gamperaliya');
  assert.ok(gamperaliya);
  const related = getRelatedBooks(DEFAULT_MUSEUM_DATA.books, gamperaliya);
  assert.equal(related.length, 3);
  assert.ok(related.every((b) => b.id !== 'gamperaliya'));
  assert.ok(related.some((b) => b.id === 'kaliyugaya'));
  assert.ok(related.some((b) => b.id === 'yuganthaya'));
});

test('globalSearch returns weighted matches across books, timeline, biography, and museum', () => {
  const koggala = globalSearch(DEFAULT_MUSEUM_DATA, 'Koggala', 'en');
  assert.ok(koggala.length > 5);
  const types = new Set(koggala.map((r) => r.type));
  assert.ok(types.has('timeline') || types.has('biography') || types.has('museum'));

  const viragayaSi = globalSearch(DEFAULT_MUSEUM_DATA, 'විරාගය', 'si');
  assert.ok(viragayaSi.some((r) => r.type === 'book' && r.targetId === 'viragaya'));

  assert.equal(globalSearch(DEFAULT_MUSEUM_DATA, '   ', 'en').length, 0);
});

test('quiz dataset has 30+ verified bilingual questions and accurate scoring', () => {
  assert.ok(DEFAULT_MUSEUM_DATA.quiz.length >= 30);

  const beginner = filterQuizQuestions(DEFAULT_MUSEUM_DATA.quiz, 'beginner');
  const intermediate = filterQuizQuestions(DEFAULT_MUSEUM_DATA.quiz, 'intermediate');
  const advanced = filterQuizQuestions(DEFAULT_MUSEUM_DATA.quiz, 'advanced');
  assert.ok(beginner.length >= 10);
  assert.ok(intermediate.length >= 10);
  assert.ok(advanced.length >= 10);

  const answers: Record<string, number> = {
    [beginner[0].id]: beginner[0].correctIndex,
    [beginner[1].id]: (beginner[1].correctIndex + 1) % 4,
  };
  const summary = computeQuizSummary(beginner, answers);
  assert.equal(summary.answered, 2);
  assert.equal(summary.correct, 1);
  assert.equal(summary.accuracyPercent, 50);
  assert.equal(summary.tier, 'explorer');

  const perfectAnswers: Record<string, number> = {};
  for (const q of beginner) {
    perfectAnswers[q.id] = q.correctIndex;
  }
  const perfectSummary = computeQuizSummary(beginner, perfectAnswers);
  assert.equal(perfectSummary.progressPercent, 100);
  assert.equal(perfectSummary.accuracyPercent, 100);
  assert.equal(perfectSummary.tier, 'scholar');
});

test('validateBookInput enforces required bilingual fields and valid publication year', () => {
  assert.ok(validateBookInput({ titleEn: '', titleSi: 'ලීලා', year: 1914, summary: { en: 'a', si: 'b' } }));
  assert.ok(validateBookInput({ titleEn: 'Test', titleSi: 'ලීලා', year: 1700, summary: { en: 'a', si: 'b' } }));
  assert.equal(
    validateBookInput({ titleEn: 'Valid Book', titleSi: 'සාධාරණ කෘතිය', year: 1950, summary: { en: 'Summary', si: 'සාරාංශය' } }),
    null,
  );
});
