import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AdminDashboard } from './components/AdminDashboard';
import { BiographySection } from './components/BiographySection';
import { BookDetailModal, BookLibrarySection } from './components/BookLibrarySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HeroSection } from './components/HeroSection';
import { LoadingCurtain } from './components/LoadingCurtain';
import { MadolDoovaSection } from './components/MadolDoovaSection';
import { Navbar } from './components/Navbar';
import { PhilosophyHeritageSection } from './components/PhilosophyHeritageSection';
import { QuizSection } from './components/QuizSection';
import { ReferencesAboutSection } from './components/ReferencesAboutSection';
import { TimelineSection } from './components/TimelineSection';
import { TrilogySection } from './components/TrilogySection';
import { VirtualMuseumSection } from './components/VirtualMuseumSection';
import type { Book, Language, MuseumData, SearchResult } from './types/museum';
import {
  type CuratorSession,
  loadCuratorSession,
  loadMuseumData,
  loadSavedLanguage,
  saveCuratorSession,
  saveLanguage,
  saveMuseumData,
} from './utils/storage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadSavedLanguage());
  const [data, setData] = useState<MuseumData>(() => loadMuseumData());
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [curatorSession, setCuratorSession] = useState<CuratorSession | null>(() => loadCuratorSession());
  const [activeSection, setActiveSection] = useState('home');
  const [langFading, setLangFading] = useState(false);

  // Sync language preference & document classes
  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang === 'si' ? 'si' : 'en';
    document.body.classList.toggle('lang-si', lang === 'si');
    setLangFading(true);
    const timer = window.setTimeout(() => setLangFading(false), 280);
    return () => window.clearTimeout(timer);
  }, [lang]);

  // Global keyboard shortcut (Cmd/Ctrl+K or '/') to open search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll spy for active nav underline
  useEffect(() => {
    const sectionIds = [
      'home',
      'biography',
      'timeline',
      'library',
      'trilogy',
      'madol-doova',
      'museum',
      'gallery',
      'philosophy',
      'heritage',
      'quiz',
      'references',
      'about',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // GSAP subtle editorial scroll reveals honoring reduced motion
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.85, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.timeline-card').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { opacity: 0.82, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            delay: Math.min(idx * 0.04, 0.2),
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSelectSearchResult = (res: SearchResult) => {
    setSearchOpen(false);
    if (res.type === 'book' && res.targetId) {
      const match = data.books.find((b) => b.id === res.targetId);
      if (match) {
        setSelectedBook(match);
        return;
      }
    }
    const targetEl = document.getElementById(res.sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePublishData = (next: MuseumData) => {
    setData(next);
    saveMuseumData(next);
  };

  const handleStartSession = (curatorName: string) => {
    const session: CuratorSession = {
      curatorName,
      startedAt: new Date().toISOString(),
    };
    setCuratorSession(session);
    saveCuratorSession(session);
  };

  const handleEndSession = () => {
    setCuratorSession(null);
    saveCuratorSession(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#2B1B12]">
      <LoadingCurtain lang={lang} />

      <Navbar
        lang={lang}
        onToggleLang={setLang}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        activeSection={activeSection}
      />

      <main className={`flex-1 ${langFading ? 'animate-lang-fade' : ''}`}>
        <HeroSection lang={lang} hero={data.hero} />
        <BiographySection lang={lang} chapters={data.biography} />
        <TimelineSection lang={lang} events={data.timeline} />
        <BookLibrarySection lang={lang} books={data.books} onSelectBook={setSelectedBook} />
        <TrilogySection lang={lang} books={data.books} onSelectBook={setSelectedBook} />
        <MadolDoovaSection lang={lang} />
        <VirtualMuseumSection lang={lang} rooms={data.museumRooms} />
        <GallerySection lang={lang} items={data.gallery} />
        <PhilosophyHeritageSection lang={lang} themes={data.philosophy} />
        <QuizSection lang={lang} questions={data.quiz} />
        <ReferencesAboutSection
          lang={lang}
          references={data.references}
          onOpenAdmin={() => setAdminOpen(true)}
        />
      </main>

      <Footer lang={lang} onOpenAdmin={() => setAdminOpen(true)} />

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          allBooks={data.books}
          lang={lang}
          onClose={() => setSelectedBook(null)}
          onSelectBook={setSelectedBook}
        />
      )}

      <GlobalSearchModal
        open={searchOpen}
        lang={lang}
        data={data}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />

      <AdminDashboard
        open={adminOpen}
        lang={lang}
        data={data}
        session={curatorSession}
        onStartSession={handleStartSession}
        onEndSession={handleEndSession}
        onPublish={handlePublishData}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
