import { DEFAULT_MUSEUM_DATA } from '../data/defaultData';
import type { Language, MuseumData } from '../types/museum';

const LANG_KEY = 'mw_museum_language';
const DATA_KEY = 'mw_museum_data_v2';
const CURATOR_KEY = 'mw_museum_curator_session';

export interface CuratorSession {
  curatorName: string;
  startedAt: string;
}

export function loadSavedLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_KEY);
    return raw === 'si' ? 'si' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadMuseumData(): MuseumData {
  try {
    const raw = window.localStorage.getItem(DATA_KEY);
    if (!raw) return DEFAULT_MUSEUM_DATA;
    const parsed = JSON.parse(raw) as Partial<MuseumData>;
    if (!parsed || !Array.isArray(parsed.books) || !Array.isArray(parsed.timeline) || !Array.isArray(parsed.quiz)) {
      return DEFAULT_MUSEUM_DATA;
    }
    return {
      ...DEFAULT_MUSEUM_DATA,
      ...parsed,
    };
  } catch {
    return DEFAULT_MUSEUM_DATA;
  }
}

export function saveMuseumData(data: MuseumData): void {
  try {
    window.localStorage.setItem(
      DATA_KEY,
      JSON.stringify({
        ...data,
        lastUpdated: new Date().toISOString().slice(0, 10),
      }),
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetMuseumData(): MuseumData {
  try {
    window.localStorage.removeItem(DATA_KEY);
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_MUSEUM_DATA;
}

export function loadCuratorSession(): CuratorSession | null {
  try {
    const raw = window.localStorage.getItem(CURATOR_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CuratorSession;
    return parsed?.curatorName ? parsed : null;
  } catch {
    return null;
  }
}

export function saveCuratorSession(session: CuratorSession | null): void {
  try {
    if (!session) {
      window.localStorage.removeItem(CURATOR_KEY);
    } else {
      window.localStorage.setItem(CURATOR_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors
  }
}
