import { useState } from 'react';
import {
  BookOpen,
  Download,
  Image as ImageIcon,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { BOOK_GENRES, GALLERY_CATEGORIES } from '../data/uiStrings';
import type {
  Book,
  BookGenre,
  GalleryCategory,
  Language,
  MuseumData,
  QuizDifficulty,
} from '../types/museum';
import { slugifyId, validateBookInput } from '../utils/museumLogic';
import { type CuratorSession, resetMuseumData } from '../utils/storage';

type AdminTab = 'overview' | 'hero' | 'books' | 'timeline' | 'gallery' | 'quiz' | 'references';

export function AdminDashboard({
  open,
  lang,
  data,
  session,
  onStartSession,
  onEndSession,
  onPublish,
  onClose,
}: {
  open: boolean;
  lang: Language;
  data: MuseumData;
  session: CuratorSession | null;
  onStartSession: (name: string) => void;
  onEndSession: () => void;
  onPublish: (next: MuseumData) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [curatorInput, setCuratorInput] = useState('');
  const [draft, setDraft] = useState<MuseumData>(data);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Add Book Form
  const [newBook, setNewBook] = useState<{
    titleEn: string;
    titleSi: string;
    year: string;
    genre: BookGenre;
    summaryEn: string;
    summarySi: string;
    clothColor: string;
  }>({
    titleEn: '',
    titleSi: '',
    year: '1950',
    genre: 'Novels',
    summaryEn: '',
    summarySi: '',
    clothColor: '#4B3021',
  });

  // Add Timeline Event Form
  const [newEvent, setNewEvent] = useState({
    year: '1950',
    titleEn: '',
    titleSi: '',
    descEn: '',
    descSi: '',
  });

  // Add Gallery Plate Form
  const [newGal, setNewGal] = useState({
    titleEn: '',
    titleSi: '',
    category: 'Koggala' as GalleryCategory,
    yearLabel: 'Curatorial Entry',
    captionEn: '',
    captionSi: '',
    attribution: 'Local Curator Entry',
  });

  // Add Quiz Question Form
  const [newQuiz, setNewQuiz] = useState({
    difficulty: 'beginner' as QuizDifficulty,
    questionEn: '',
    questionSi: '',
    optionsEn: ['', '', '', ''],
    correctIndex: 0,
    explanationEn: '',
  });

  // Add Reference Form
  const [newRef, setNewRef] = useState({
    titleEn: '',
    titleSi: '',
    organization: '',
    url: 'https://',
    descEn: '',
  });

  if (!open) return null;

  const flash = (msg: string) => {
    setErrorMsg(null);
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3200);
  };

  const commitDraft = (next: MuseumData, message: string) => {
    setDraft(next);
    onPublish(next);
    flash(message);
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    const candidate: Partial<Book> = {
      titleEn: newBook.titleEn.trim(),
      titleSi: newBook.titleSi.trim(),
      year: Number.parseInt(newBook.year, 10),
      genre: newBook.genre,
      summary: { en: newBook.summaryEn.trim(), si: newBook.summarySi.trim() },
    };
    const err = validateBookInput(candidate);
    if (err) {
      setErrorMsg(err);
      return;
    }
    const created: Book = {
      id: slugifyId(newBook.titleEn),
      titleEn: newBook.titleEn.trim(),
      titleSi: newBook.titleSi.trim(),
      year: Number.parseInt(newBook.year, 10),
      genre: newBook.genre,
      summary: { en: newBook.summaryEn.trim(), si: newBook.summarySi.trim() },
      significance: {
        en: 'Added via local Curator Studio demonstration mode.',
        si: 'දේශීය පරිපාලන පුවරුව හරහා එක් කළ කෘතියකි.',
      },
      publisherNote: {
        en: `First published ${newBook.year} · Added locally.`,
        si: `පළමු ප්‍රකාශනය ${newBook.year} · දේශීයව එක් කළ සටහනකි.`,
      },
      readingUrl: 'https://www.martinwickramasinghe.info/',
      sourceLabel: 'Local Curator Entry',
      relatedIds: [],
      clothColor: newBook.clothColor,
    };
    commitDraft(
      { ...draft, books: [created, ...draft.books] },
      `Published "${created.titleEn}" to the Digital Library.`,
    );
    setNewBook({
      titleEn: '',
      titleSi: '',
      year: '1950',
      genre: 'Novels',
      summaryEn: '',
      summarySi: '',
      clothColor: '#4B3021',
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `martin-wickramasinghe-museum-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Exported museum dataset as JSON.');
  };

  const handleReset = () => {
    const fresh = resetMuseumData();
    setDraft(fresh);
    onPublish(fresh);
    flash('Restored verified default museum archive.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curator Studio Administration Dashboard"
      className="fixed inset-0 z-[95] bg-[#2B1B12]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="w-full max-w-6xl h-[92vh] paper-texture border border-[#C5A46D]/60 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-[#4B3021] text-[#FFFFFF] px-6 py-4 flex items-center justify-between gap-4 border-b border-[#C5A46D]/40">
          <div>
            <h2 className="font-editorial text-2xl font-semibold">
              {lang === 'si' ? 'කෞතුකාගාර පරිපාලන පුවරුව' : 'Curator Studio'}
            </h2>
            <p className="text-[11px] text-[#D4AF37]">
              {lang === 'si'
                ? 'දේශීය නිරූපණ මාදිලිය (localStorage) · නිෂ්පාදන Firebase/DB සම්බන්ධතාව අක්‍රියයි'
                : 'Local Demonstration Mode (localStorage) · No hardcoded passwords'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {session && (
              <button
                type="button"
                onClick={onEndSession}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#C5A46D]/45 text-[#D4AF37] hover:bg-[#3D2619]"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{session.curatorName}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Curator Studio"
              className="p-2 text-[#FFFFFF] hover:text-[#C5A46D]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate (Local Demo Session — Zero Hardcoded Passwords) */}
        {!session ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = curatorInput.trim();
                if (!name) {
                  setErrorMsg('Please enter a curator name to begin your local session.');
                  return;
                }
                setErrorMsg(null);
                onStartSession(name);
              }}
              className="w-full max-w-md border border-[#C5A46D]/45 bg-[#FFFFFF] p-8 space-y-5"
            >
              <div>
                <h3 className="font-editorial text-3xl font-semibold text-[#4B3021]">
                  {lang === 'si' ? 'දේශීය සංස්කරණ සැසිය අරඹන්න' : 'Start Local Curator Session'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5E4431]">
                  {lang === 'si'
                    ? 'Firebase සැකසුම ප්‍රතික්ෂේප කළ බැවින් මෙය ඔබගේ බ්‍රව්සරයේ ක්‍රියා කරන දේශීය නිරූපණ පුවරුවකි. මුරපදයක් ස්ථිරව කේතනය කර නොමැත.'
                    : 'Because cloud backend setup was declined, this dashboard runs in client-side local demo mode persisted to your browser. For production multi-user publishing, connect Firebase Auth + Firestore or a PostgreSQL backend with role-based access.'}
                </p>
              </div>
              {errorMsg && <p className="text-xs text-[#8A2E2E] font-medium">{errorMsg}</p>}
              <div>
                <label htmlFor="curator-name" className="block text-xs font-semibold text-[#4B3021] mb-1.5">
                  {lang === 'si' ? 'සංස්කාරක නම' : 'Curator Display Name'}
                </label>
                <input
                  id="curator-name"
                  type="text"
                  value={curatorInput}
                  onChange={(e) => setCuratorInput(e.target.value)}
                  placeholder="e.g. Rusiru Thanuja"
                  className="w-full px-3.5 py-2.5 border border-[#C5A46D]/45 bg-[#FFFFFF] text-sm focus:outline-none focus:border-[#4B3021]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold tracking-wide hover:bg-[#795638]"
              >
                {lang === 'si' ? 'පුවරුව විවෘත කරන්න' : 'Enter Local Studio'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row min-h-0">
            {/* Sidebar */}
            <aside className="md:w-56 border-b md:border-b-0 md:border-r border-[#C5A46D]/30 bg-[#F3E6CF]/65 p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto shrink-0">
              {(
                [
                  ['overview', 'Overview'],
                  ['hero', 'Hero Banner'],
                  ['books', `Books (${draft.books.length})`],
                  ['timeline', `Timeline (${draft.timeline.length})`],
                  ['gallery', `Gallery (${draft.gallery.length})`],
                  ['quiz', `Quiz (${draft.quiz.length})`],
                  ['references', `References (${draft.references.length})`],
                ] as [AdminTab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTab(id);
                    setErrorMsg(null);
                  }}
                  className={`px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors ${
                    tab === id
                      ? 'bg-[#4B3021] text-[#FFFFFF]'
                      : 'text-[#5E4431] hover:bg-[#FFFFFF]'
                  }`}
                >
                  {label}
                </button>
              ))}
              <div className="hidden md:block mt-auto pt-4 border-t border-[#C5A46D]/30 space-y-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs border border-[#C5A46D]/40 text-[#4B3021] hover:bg-[#FFFFFF]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs border border-[#8A2E2E]/40 text-[#722020] hover:bg-[#8A2E2E]/10"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Seed Data</span>
                </button>
              </div>
            </aside>

            {/* Main Panel */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 museum-scroll space-y-6">
              {notice && (
                <div className="px-4 py-3 border border-[#4B3021]/30 bg-[#4B3021]/10 text-sm text-[#4B3021]">
                  {notice}
                </div>
              )}
              {errorMsg && (
                <div className="px-4 py-3 border border-[#8A2E2E]/40 bg-[#8A2E2E]/10 text-sm text-[#722020]">
                  {errorMsg}
                </div>
              )}

              {tab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Books', val: draft.books.length },
                      { label: 'Timeline Events', val: draft.timeline.length },
                      { label: 'Gallery Plates', val: draft.gallery.length },
                      { label: 'Quiz Questions', val: draft.quiz.length },
                    ].map((s) => (
                      <div key={s.label} className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5">
                        <p className="text-xs text-[#795638]">{s.label}</p>
                        <p className="mt-1 font-editorial text-4xl font-semibold text-[#4B3021] tabular-nums">
                          {s.val}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-6 space-y-3 text-sm text-[#5E4431]">
                    <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                      Backend &amp; Production Configuration Guide
                    </h3>
                    <p>
                      This demo studio persists every edit locally in your browser&apos;s{' '}
                      <code className="text-xs bg-[#F3E6CF] px-1.5 py-0.5">localStorage</code> so you can test
                      adding, editing, publishing, and resetting museum entries immediately.
                    </p>
                    <p>
                      For multi-administrator production hosting (including Cloudflare Pages/Workers), pair this
                      frontend with authenticated server-side API routes or Firebase Auth + Firestore security rules
                      restricting write permissions to verified curator UIDs. Never embed administrator passwords in
                      client-side JavaScript.
                    </p>
                  </div>
                </div>
              )}

              {tab === 'hero' && (
                <div className="space-y-4 max-w-2xl">
                  <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                    Edit Homepage Hero Banner
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-[#795638] mb-1">English Subtitle</label>
                    <input
                      value={draft.hero.subtitleEn}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, subtitleEn: e.target.value } })
                      }
                      className="w-full px-3.5 py-2 border border-[#C5A46D]/45 bg-[#FFFFFF] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#795638] mb-1">Sinhala Subtitle</label>
                    <input
                      value={draft.hero.subtitleSi}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, subtitleSi: e.target.value } })
                      }
                      className="w-full px-3.5 py-2 border border-[#C5A46D]/45 bg-[#FFFFFF] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#795638] mb-1">Intro (English)</label>
                    <textarea
                      rows={3}
                      value={draft.hero.intro.en}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, intro: { ...draft.hero.intro, en: e.target.value } },
                        })
                      }
                      className="w-full px-3.5 py-2 border border-[#C5A46D]/45 bg-[#FFFFFF] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#795638] mb-1">Intro (Sinhala)</label>
                    <textarea
                      rows={3}
                      value={draft.hero.intro.si}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, intro: { ...draft.hero.intro, si: e.target.value } },
                        })
                      }
                      className="w-full px-3.5 py-2 border border-[#C5A46D]/45 bg-[#FFFFFF] text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => commitDraft(draft, 'Hero banner updated and published.')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold hover:bg-[#795638]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Publish Banner Changes</span>
                  </button>
                </div>
              )}

              {tab === 'books' && (
                <div className="space-y-8">
                  <form onSubmit={handleAddBook} className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5 space-y-4">
                    <h3 className="font-editorial text-2xl font-semibold text-[#4B3021] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#C5A46D]" />
                      <span>Add Book Entry</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <input
                        placeholder="English Title *"
                        value={newBook.titleEn}
                        onChange={(e) => setNewBook({ ...newBook, titleEn: e.target.value })}
                        className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm"
                      />
                      <input
                        placeholder="Sinhala Title *"
                        value={newBook.titleSi}
                        onChange={(e) => setNewBook({ ...newBook, titleSi: e.target.value })}
                        className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Year *"
                        value={newBook.year}
                        onChange={(e) => setNewBook({ ...newBook, year: e.target.value })}
                        className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm tabular-nums"
                      />
                      <select
                        value={newBook.genre}
                        onChange={(e) => setNewBook({ ...newBook, genre: e.target.value as BookGenre })}
                        className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm"
                      >
                        {BOOK_GENRES.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <textarea
                        rows={2}
                        placeholder="Original English summary *"
                        value={newBook.summaryEn}
                        onChange={(e) => setNewBook({ ...newBook, summaryEn: e.target.value })}
                        className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm"
                      />
                      <textarea
                        rows={2}
                        placeholder="Original Sinhala summary *"
                        value={newBook.summarySi}
                        onChange={(e) => setNewBook({ ...newBook, summarySi: e.target.value })}
                        className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs text-[#795638]">
                        <span>Cover Cloth Color:</span>
                        <input
                          type="color"
                          value={newBook.clothColor}
                          onChange={(e) => setNewBook({ ...newBook, clothColor: e.target.value })}
                        />
                      </label>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold hover:bg-[#795638]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add &amp; Publish Book</span>
                      </button>
                    </div>
                  </form>

                  <div className="divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30">
                    {draft.books.map((book) => (
                      <div key={book.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#4B3021] truncate">
                            {book.titleSi} — {book.titleEn}
                          </p>
                          <p className="text-xs text-[#795638] tabular-nums">
                            {book.year} · {book.genre}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            commitDraft(
                              { ...draft, books: draft.books.filter((b) => b.id !== book.id) },
                              `Removed "${book.titleEn}".`,
                            )
                          }
                          aria-label={`Delete ${book.titleEn}`}
                          className="p-2 text-[#722020] hover:bg-[#8A2E2E]/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'timeline' && (
                <div className="space-y-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newEvent.titleEn.trim() || !newEvent.year) {
                        setErrorMsg('Please provide a year and English event title.');
                        return;
                      }
                      const created = {
                        id: slugifyId(`${newEvent.year}-${newEvent.titleEn}`),
                        year: Number.parseInt(newEvent.year, 10),
                        era: 'major-works' as const,
                        title: { en: newEvent.titleEn.trim(), si: newEvent.titleSi.trim() || newEvent.titleEn.trim() },
                        description: { en: newEvent.descEn.trim(), si: newEvent.descSi.trim() || newEvent.descEn.trim() },
                        details: { en: newEvent.descEn.trim(), si: newEvent.descSi.trim() || newEvent.descEn.trim() },
                      };
                      commitDraft(
                        { ...draft, timeline: [...draft.timeline, created].sort((a, b) => a.year - b.year) },
                        'Added timeline event.',
                      );
                      setNewEvent({ year: '1950', titleEn: '', titleSi: '', descEn: '', descSi: '' });
                    }}
                    className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5 space-y-3"
                  >
                    <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">Add Timeline Event</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input type="number" placeholder="Year" value={newEvent.year} onChange={(e) => setNewEvent({ ...newEvent, year: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="Title (EN) *" value={newEvent.titleEn} onChange={(e) => setNewEvent({ ...newEvent, titleEn: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="Title (SI)" value={newEvent.titleSi} onChange={(e) => setNewEvent({ ...newEvent, titleSi: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input placeholder="Description (EN)" value={newEvent.descEn} onChange={(e) => setNewEvent({ ...newEvent, descEn: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="Description (SI)" value={newEvent.descSi} onChange={(e) => setNewEvent({ ...newEvent, descSi: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                    </div>
                    <button type="submit" className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Event</span>
                    </button>
                  </form>
                  <div className="divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30">
                    {draft.timeline.map((ev) => (
                      <div key={ev.id} className="py-3 flex items-center justify-between gap-4">
                        <p className="text-sm text-[#4B3021]">
                          <strong className="tabular-nums">{ev.year}</strong> — {ev.title.en}
                        </p>
                        <button
                          type="button"
                          onClick={() => commitDraft({ ...draft, timeline: draft.timeline.filter((x) => x.id !== ev.id) }, 'Removed timeline event.')}
                          className="p-2 text-[#722020] hover:bg-[#8A2E2E]/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'gallery' && (
                <div className="space-y-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newGal.titleEn.trim()) {
                        setErrorMsg('Please enter a title for the archive plate.');
                        return;
                      }
                      const created = {
                        id: slugifyId(newGal.titleEn),
                        title: { en: newGal.titleEn.trim(), si: newGal.titleSi.trim() || newGal.titleEn.trim() },
                        category: newGal.category,
                        yearLabel: newGal.yearLabel,
                        caption: { en: newGal.captionEn.trim(), si: newGal.captionSi.trim() || newGal.captionEn.trim() },
                        attribution: newGal.attribution,
                        sourceUrl: 'https://www.martinwickramasinghe.com/',
                        mediaType: 'archival-reference' as const,
                        aspect: 'landscape' as const,
                      };
                      commitDraft({ ...draft, gallery: [created, ...draft.gallery] }, 'Added gallery archival plate.');
                      setNewGal({ ...newGal, titleEn: '', titleSi: '', captionEn: '', captionSi: '' });
                    }}
                    className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5 space-y-3"
                  >
                    <h3 className="font-editorial text-2xl font-semibold text-[#4B3021] flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#C5A46D]" />
                      <span>Add Archival Gallery Reference</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input placeholder="Title (EN) *" value={newGal.titleEn} onChange={(e) => setNewGal({ ...newGal, titleEn: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="Title (SI)" value={newGal.titleSi} onChange={(e) => setNewGal({ ...newGal, titleSi: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <select value={newGal.category} onChange={(e) => setNewGal({ ...newGal, category: e.target.value as GalleryCategory })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm">
                        {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <input placeholder="Caption (EN)" value={newGal.captionEn} onChange={(e) => setNewGal({ ...newGal, captionEn: e.target.value })} className="w-full px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                    <button type="submit" className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Plate</span>
                    </button>
                  </form>
                  <div className="divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30">
                    {draft.gallery.map((g) => (
                      <div key={g.id} className="py-3 flex items-center justify-between gap-4">
                        <p className="text-sm text-[#4B3021]">{g.title.en} · <span className="text-xs text-[#795638]">{g.category}</span></p>
                        <button type="button" onClick={() => commitDraft({ ...draft, gallery: draft.gallery.filter((x) => x.id !== g.id) }, 'Removed gallery plate.')} className="p-2 text-[#722020] hover:bg-[#8A2E2E]/10">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'quiz' && (
                <div className="space-y-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newQuiz.questionEn.trim() || newQuiz.optionsEn.some((o) => !o.trim())) {
                        setErrorMsg('Provide the English question and all four answer options.');
                        return;
                      }
                      const created = {
                        id: slugifyId(`q-${Date.now()}`),
                        difficulty: newQuiz.difficulty,
                        question: { en: newQuiz.questionEn.trim(), si: newQuiz.questionSi.trim() || newQuiz.questionEn.trim() },
                        options: newQuiz.optionsEn.map((o) => ({ en: o.trim(), si: o.trim() })),
                        correctIndex: newQuiz.correctIndex,
                        explanation: { en: newQuiz.explanationEn.trim() || 'Verified curator note.', si: newQuiz.explanationEn.trim() || 'සංස්කාරක සටහනකි.' },
                        sourceNote: 'Local Curator Studio',
                      };
                      commitDraft({ ...draft, quiz: [created, ...draft.quiz] }, 'Added quiz question.');
                      setNewQuiz({ difficulty: 'beginner', questionEn: '', questionSi: '', optionsEn: ['', '', '', ''], correctIndex: 0, explanationEn: '' });
                    }}
                    className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5 space-y-3"
                  >
                    <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">Add Quiz Question</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input placeholder="Question (EN) *" value={newQuiz.questionEn} onChange={(e) => setNewQuiz({ ...newQuiz, questionEn: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <select value={newQuiz.difficulty} onChange={(e) => setNewQuiz({ ...newQuiz, difficulty: e.target.value as QuizDifficulty })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm">
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {newQuiz.optionsEn.map((opt, idx) => (
                        <input
                          key={idx}
                          placeholder={`Option ${String.fromCharCode(65 + idx)} *`}
                          value={opt}
                          onChange={(e) => {
                            const copy = [...newQuiz.optionsEn];
                            copy[idx] = e.target.value;
                            setNewQuiz({ ...newQuiz, optionsEn: copy });
                          }}
                          className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm"
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <select value={newQuiz.correctIndex} onChange={(e) => setNewQuiz({ ...newQuiz, correctIndex: Number(e.target.value) })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm">
                        <option value={0}>Correct: A</option>
                        <option value={1}>Correct: B</option>
                        <option value={2}>Correct: C</option>
                        <option value={3}>Correct: D</option>
                      </select>
                      <input placeholder="Explanation" value={newQuiz.explanationEn} onChange={(e) => setNewQuiz({ ...newQuiz, explanationEn: e.target.value })} className="flex-1 px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <button type="submit" className="px-5 py-2 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold">Add Question</button>
                    </div>
                  </form>
                  <p className="text-xs text-[#795638]">Showing first 12 of {draft.quiz.length} questions:</p>
                  <div className="divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30">
                    {draft.quiz.slice(0, 12).map((q) => (
                      <div key={q.id} className="py-2.5 flex items-center justify-between gap-4">
                        <p className="text-sm text-[#4B3021] truncate">{q.question.en}</p>
                        <button type="button" onClick={() => commitDraft({ ...draft, quiz: draft.quiz.filter((x) => x.id !== q.id) }, 'Removed question.')} className="p-1.5 text-[#722020]">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'references' && (
                <div className="space-y-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newRef.titleEn.trim() || !newRef.url.trim()) {
                        setErrorMsg('Please provide a reference title and URL.');
                        return;
                      }
                      const created = {
                        id: slugifyId(newRef.titleEn),
                        title: { en: newRef.titleEn.trim(), si: newRef.titleSi.trim() || newRef.titleEn.trim() },
                        organization: newRef.organization.trim() || 'Academic Reference',
                        url: newRef.url.trim(),
                        description: { en: newRef.descEn.trim(), si: newRef.descEn.trim() },
                        category: 'academic' as const,
                      };
                      commitDraft({ ...draft, references: [...draft.references, created] }, 'Added reference source.');
                      setNewRef({ titleEn: '', titleSi: '', organization: '', url: 'https://', descEn: '' });
                    }}
                    className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5 space-y-3"
                  >
                    <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">Add Reference Source</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input placeholder="Title (EN) *" value={newRef.titleEn} onChange={(e) => setNewRef({ ...newRef, titleEn: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="Organization" value={newRef.organization} onChange={(e) => setNewRef({ ...newRef, organization: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="URL *" value={newRef.url} onChange={(e) => setNewRef({ ...newRef, url: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                      <input placeholder="Description" value={newRef.descEn} onChange={(e) => setNewRef({ ...newRef, descEn: e.target.value })} className="px-3 py-2 border border-[#C5A46D]/40 bg-[#FFFFFF] text-sm" />
                    </div>
                    <button type="submit" className="px-5 py-2 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold">Add Source</button>
                  </form>
                  <div className="divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30">
                    {draft.references.map((r) => (
                      <div key={r.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#4B3021] truncate">{r.title.en}</p>
                          <p className="text-xs text-[#795638] truncate">{r.url}</p>
                        </div>
                        <button type="button" onClick={() => commitDraft({ ...draft, references: draft.references.filter((x) => x.id !== r.id) }, 'Removed reference.')} className="p-2 text-[#722020]">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
