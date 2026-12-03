export type Language = 'en' | 'te';

export type MatchStatusType = 'potential_match' | 'needs_verification' | 'not_matched';

export interface Scholarship {
  id: string;
  name: string;
  nameTe?: string;
  administeringAuthority: string;
  administeringAuthorityTe?: string;
  coverage: string;
  eligibleClasses: number[];
  selectionClass?: number | null;
  categories: string[];
  incomeLimitINR: number | null;
  schoolTypes: string[];
  disabilityCriteria: string | null;
  occupationCriteria: string | null;
  academicCriteria: string[];
  benefitDescription: string;
  benefitAmountINR: number | null;
  applicationType: string;
  applicationStatus: string;
  deadline: string;
  requiredDocuments: string[];
  howToApply: string[];
  officialInformationUrl: string;
  officialApplicationUrl: string;
  lastVerifiedDate: string;
  verificationStatus: string;
  eligibilityNotes: string;
  demoOnly: boolean;
  beneficiaryGroup?: string;
  beneficiaryGroupTe?: string;
  type?: string;
}

export interface MatchEvaluation {
  scholarshipId: string;
  status: MatchStatusType;
  score: number;
  explanation: string;
  matchedCriteria: string[];
  unmatchedCriteria: string[];
  verificationItems: string[];
}

export interface EvaluatedScholarship extends Scholarship {
  matchResult: MatchEvaluation;
}

export interface StudentProfile {
  id?: string;
  title?: string;
  titleTe?: string;
  description?: string;
  studentName: string;
  state: string;
  currentClass: string;
  socialCategory: string;
  familyIncome: string;
  schoolType: string;
  hasDisability: string;
  parentOccupation: string;
  academicScore: string;
  preferences?: string[];
}

export interface DemoProfile extends StudentProfile {
  id: string;
  title: string;
  titleTe: string;
  description: string;
}

export interface FaqItem {
  category: 'general' | 'eligibility' | 'income' | 'documents' | 'portals' | 'safety';
  qEn: string;
  qTe: string;
  aEn: string;
  aTe: string;
}

export interface ScholarshipFilters {
  state: string;
  class: string;
  category: string;
  status: string;
  search: string;
}

export type SortOption = 'score' | 'name' | 'class';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

