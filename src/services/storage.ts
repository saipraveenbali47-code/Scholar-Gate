import type { Language, Scholarship, StudentProfile } from '../types/scholarship';

export const StorageKeys = {
  BOOKMARKS: 'scholargate_bookmarks',
  CHECKLISTS: 'scholargate_checklists',
  LANGUAGE: 'scholargate_lang',
  ACTIVE_PROFILE: 'scholargate_active_profile',
  CUSTOM_SCHOLARSHIPS: 'scholargate_custom_scholarships',
} as const;

export type ChecklistMap = Record<string, Record<number, boolean>>;

export const StorageService = {
  getBookmarks(): string[] {
    try {
      const data = localStorage.getItem(StorageKeys.BOOKMARKS);
      const parsed = data ? JSON.parse(data) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  setBookmarks(bookmarks: string[]): void {
    try {
      localStorage.setItem(StorageKeys.BOOKMARKS, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  },

  toggleBookmark(scholarshipId: string): { bookmarks: string[]; isBookmarked: boolean } {
    const bookmarks = this.getBookmarks();
    const index = bookmarks.indexOf(scholarshipId);
    let isBookmarked = false;

    if (index > -1) {
      bookmarks.splice(index, 1);
      isBookmarked = false;
    } else {
      bookmarks.push(scholarshipId);
      isBookmarked = true;
    }

    this.setBookmarks(bookmarks);
    return { bookmarks, isBookmarked };
  },

  getAllChecklists(): ChecklistMap {
    try {
      const raw = localStorage.getItem(StorageKeys.CHECKLISTS);
      return raw ? (JSON.parse(raw) as ChecklistMap) : {};
    } catch {
      return {};
    }
  },

  getChecklist(scholarshipId: string): Record<number, boolean> {
    const all = this.getAllChecklists();
    return all[scholarshipId] || {};
  },

  setChecklistItem(scholarshipId: string, itemIndex: number, isChecked: boolean): ChecklistMap {
    const all = this.getAllChecklists();
    if (!all[scholarshipId]) {
      all[scholarshipId] = {};
    }
    all[scholarshipId][itemIndex] = isChecked;
    try {
      localStorage.setItem(StorageKeys.CHECKLISTS, JSON.stringify(all));
    } catch {
      // Ignore storage errors
    }
    return all;
  },

  resetChecklist(scholarshipId: string): ChecklistMap {
    const all = this.getAllChecklists();
    delete all[scholarshipId];
    try {
      localStorage.setItem(StorageKeys.CHECKLISTS, JSON.stringify(all));
    } catch {
      // Ignore storage errors
    }
    return all;
  },

  getLanguage(): Language {
    try {
      const lang = localStorage.getItem(StorageKeys.LANGUAGE);
      return lang === 'te' ? 'te' : 'en';
    } catch {
      return 'en';
    }
  },

  setLanguage(lang: Language): void {
    try {
      localStorage.setItem(StorageKeys.LANGUAGE, lang);
    } catch {
      // Ignore storage errors
    }
  },

  saveActiveProfile(profile: StudentProfile): void {
    try {
      localStorage.setItem(StorageKeys.ACTIVE_PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  },

  getActiveProfile(): StudentProfile | null {
    try {
      const data = localStorage.getItem(StorageKeys.ACTIVE_PROFILE);
      return data ? (JSON.parse(data) as StudentProfile) : null;
    } catch {
      return null;
    }
  },

  clearActiveProfile(): void {
    try {
      localStorage.removeItem(StorageKeys.ACTIVE_PROFILE);
    } catch {
      // Ignore storage errors
    }
  },

  getCustomScholarships(): Scholarship[] {
    try {
      const data = localStorage.getItem(StorageKeys.CUSTOM_SCHOLARSHIPS);
      const parsed = data ? JSON.parse(data) : [];
      return Array.isArray(parsed) ? (parsed as Scholarship[]) : [];
    } catch {
      return [];
    }
  },

  saveCustomScholarships(list: Scholarship[]): void {
    try {
      localStorage.setItem(StorageKeys.CUSTOM_SCHOLARSHIPS, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  },

  clearCustomScholarships(): void {
    try {
      localStorage.removeItem(StorageKeys.CUSTOM_SCHOLARSHIPS);
    } catch {
      // Ignore storage errors
    }
  },
};

