import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_DEMO_PROFILES, DEFAULT_SCHOLARSHIPS } from '../data/dataset';
import { TRANSLATIONS } from '../data/translations';
import { MatchingEngine } from '../services/matching';
import { type ChecklistMap, StorageService } from '../services/storage';
import type {
  DemoProfile,
  EvaluatedScholarship,
  Language,
  Scholarship,
  StudentProfile,
  ToastMessage,
} from '../types/scholarship';

interface AppContextValue {
  language: Language;
  isTe: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;

  scholarships: Scholarship[];
  evaluatedScholarships: EvaluatedScholarship[];
  demoProfiles: DemoProfile[];

  activeProfile: StudentProfile | null;
  setActiveProfile: (profile: StudentProfile | null) => void;
  loadDemoProfile: (profileId: string) => DemoProfile | null;
  clearActiveProfile: () => void;

  bookmarks: string[];
  toggleBookmark: (scholarshipId: string) => void;
  isBookmarked: (scholarshipId: string) => boolean;

  checklists: ChecklistMap;
  getChecklist: (scholarshipId: string) => Record<number, boolean>;
  toggleChecklistItem: (scholarshipId: string, index: number, checked: boolean) => void;
  resetChecklist: (scholarshipId: string) => void;

  selectedScholarship: EvaluatedScholarship | null;
  openDetailsModal: (scholarship: Scholarship | EvaluatedScholarship) => void;
  closeDetailsModal: () => void;

  isDemoDataModalOpen: boolean;
  openDemoDataModal: () => void;
  closeDemoDataModal: () => void;
  addMockScholarship: () => void;
  resetScholarshipsDataset: () => void;

  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => StorageService.getLanguage());
  const [scholarships, setScholarships] = useState<Scholarship[]>(() => {
    const custom = StorageService.getCustomScholarships();
    return custom.length > 0 ? [...custom, ...DEFAULT_SCHOLARSHIPS] : [...DEFAULT_SCHOLARSHIPS];
  });
  const [activeProfile, setActiveProfileState] = useState<StudentProfile | null>(() =>
    StorageService.getActiveProfile()
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() => StorageService.getBookmarks());
  const [checklists, setChecklists] = useState<ChecklistMap>(() => StorageService.getAllChecklists());
  const [selectedScholarshipId, setSelectedScholarshipId] = useState<string | null>(null);
  const [isDemoDataModalOpen, setIsDemoDataModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isTe = language === 'te';

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    StorageService.setLanguage(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    const next: Language = language === 'en' ? 'te' : 'en';
    setLanguage(next);
    showToast(next === 'te' ? 'భాష తెలుగులోకి మార్చబడింది' : 'Language switched to English', 'info');
  }, [language, setLanguage, showToast]);

  const t = useCallback(
    (key: string) => {
      return TRANSLATIONS[language]?.[key] ?? TRANSLATIONS.en[key] ?? key;
    },
    [language]
  );

  const evaluatedScholarships = useMemo(
    () => MatchingEngine.matchAll(scholarships, activeProfile),
    [scholarships, activeProfile]
  );

  const setActiveProfile = useCallback((profile: StudentProfile | null) => {
    setActiveProfileState(profile);
    if (profile) {
      StorageService.saveActiveProfile(profile);
    } else {
      StorageService.clearActiveProfile();
    }
  }, []);

  const loadDemoProfile = useCallback(
    (profileId: string): DemoProfile | null => {
      const profile = DEFAULT_DEMO_PROFILES.find((p) => p.id === profileId) || null;
      if (!profile) return null;
      setActiveProfile({ ...profile });
      const title = isTe && profile.titleTe ? profile.titleTe : profile.title;
      showToast(
        isTe ? `డెమో ప్రొఫైల్ లోడ్ అయింది: ${title}` : `Loaded demo profile: ${title}`,
        'info'
      );
      return profile;
    },
    [isTe, setActiveProfile, showToast]
  );

  const clearActiveProfile = useCallback(() => {
    setActiveProfile(null);
    showToast(isTe ? 'ప్రొఫైల్ రీసెట్ చేయబడింది' : 'Active profile cleared', 'info');
  }, [isTe, setActiveProfile, showToast]);

  const toggleBookmark = useCallback(
    (scholarshipId: string) => {
      const result = StorageService.toggleBookmark(scholarshipId);
      setBookmarks([...result.bookmarks]);
      showToast(
        result.isBookmarked
          ? isTe
            ? 'స్కాలర్‌షిప్ బుక్‌మార్క్‌లలో సేవ్ అయింది'
            : 'Scholarship saved to bookmarks'
          : isTe
            ? 'బుక్‌మార్క్ తీసివేయబడింది'
            : 'Scholarship removed from bookmarks',
        result.isBookmarked ? 'success' : 'info'
      );
    },
    [isTe, showToast]
  );

  const isBookmarked = useCallback((scholarshipId: string) => bookmarks.includes(scholarshipId), [bookmarks]);

  const getChecklist = useCallback(
    (scholarshipId: string) => checklists[scholarshipId] || {},
    [checklists]
  );

  const toggleChecklistItem = useCallback(
    (scholarshipId: string, index: number, checked: boolean) => {
      const updated = StorageService.setChecklistItem(scholarshipId, index, checked);
      setChecklists({ ...updated });
      showToast(
        checked
          ? isTe
            ? 'డాక్యుమెంట్ పూర్తయినట్లు మార్క్ చేయబడింది'
            : 'Document marked as ready'
          : isTe
            ? 'డాక్యుమెంట్ మార్క్ తొలగించబడింది'
            : 'Document unmarked',
        checked ? 'success' : 'info'
      );
    },
    [isTe, showToast]
  );

  const resetChecklist = useCallback(
    (scholarshipId: string) => {
      const updated = StorageService.resetChecklist(scholarshipId);
      setChecklists({ ...updated });
      showToast(isTe ? 'చెక్‌లిస్ట్ రీసెట్ చేయబడింది' : 'Document checklist reset', 'info');
    },
    [isTe, showToast]
  );

  const selectedScholarship = useMemo(() => {
    if (!selectedScholarshipId) return null;
    return evaluatedScholarships.find((s) => s.id === selectedScholarshipId) || null;
  }, [evaluatedScholarships, selectedScholarshipId]);

  const openDetailsModal = useCallback((scholarship: Scholarship | EvaluatedScholarship) => {
    setSelectedScholarshipId(scholarship.id);
  }, []);

  const closeDetailsModal = useCallback(() => {
    setSelectedScholarshipId(null);
  }, []);

  const addMockScholarship = useCallback(() => {
    const mockId = `demo_${Date.now()}`;
    const mockScheme: Scholarship = {
      id: mockId,
      name: 'Special Merit Support Scheme (Prototype Demo Record)',
      nameTe: 'ప్రత్యేక మెరిట్ సహాయ పథకం (ప్రోటోటైప్ డెమో)',
      administeringAuthority: 'State Education Welfare Directorate',
      administeringAuthorityTe: 'రాష్ట్ర విద్యా సంక్షేమ డైరెక్టరేట్',
      coverage: 'All India',
      eligibleClasses: [8, 9, 10],
      selectionClass: null,
      categories: ['SC', 'ST', 'OBC', 'EBC', 'Minority', 'General'],
      incomeLimitINR: 300000,
      schoolTypes: ['Government', 'Government-aided'],
      disabilityCriteria: null,
      occupationCriteria: null,
      type: 'Demo Welfare',
      beneficiaryGroup: 'Secondary School Students',
      beneficiaryGroupTe: 'ఉన్నత పాఠశాల విద్యార్థులు',
      academicCriteria: ['Minimum 60% marks in previous examination'],
      benefitDescription:
        'Demonstration scholarship record for testing prototype portal data modifications.',
      benefitAmountINR: 5000,
      applicationType: 'Fresh',
      applicationStatus: 'Check official portal',
      deadline: 'Check official portal (Test Demonstration)',
      requiredDocuments: [
        'Previous Class Marksheet',
        'Income Certificate (<= ₹3.0 Lakhs)',
        'School Bonafide Certificate',
        'Student Aadhaar & Bank Details',
      ],
      howToApply: [
        'Step 1: Test entry for demo administration.',
        'Step 2: Submit sample verification to test portal engine.',
      ],
      officialInformationUrl: 'https://scholarships.gov.in',
      officialApplicationUrl: 'https://scholarships.gov.in',
      lastVerifiedDate: '2026-03-15',
      verificationStatus: 'Verified',
      eligibilityNotes: 'Created via Prototype Admin manager for evaluation testing.',
      demoOnly: true,
    };

    setScholarships((prev) => {
      const next = [mockScheme, ...prev];
      const customOnly = next.filter((s) => s.demoOnly);
      StorageService.saveCustomScholarships(customOnly);
      return next;
    });
    showToast('Added demo test scholarship to active dataset!');
  }, [showToast]);

  const resetScholarshipsDataset = useCallback(() => {
    StorageService.clearCustomScholarships();
    setScholarships([...DEFAULT_SCHOLARSHIPS]);
    showToast('Dataset reset to official defaults.', 'info');
  }, [showToast]);

  const value: AppContextValue = {
    language,
    isTe,
    setLanguage,
    toggleLanguage,
    t,
    scholarships,
    evaluatedScholarships,
    demoProfiles: DEFAULT_DEMO_PROFILES,
    activeProfile,
    setActiveProfile,
    loadDemoProfile,
    clearActiveProfile,
    bookmarks,
    toggleBookmark,
    isBookmarked,
    checklists,
    getChecklist,
    toggleChecklistItem,
    resetChecklist,
    selectedScholarship,
    openDetailsModal,
    closeDetailsModal,
    isDemoDataModalOpen,
    openDemoDataModal: () => setIsDemoDataModalOpen(true),
    closeDemoDataModal: () => setIsDemoDataModalOpen(false),
    addMockScholarship,
    resetScholarshipsDataset,
    toasts,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}

