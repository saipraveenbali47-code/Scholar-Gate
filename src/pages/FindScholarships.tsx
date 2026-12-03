import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Edit3,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { DemoProfileBar } from '../components/navigation/DemoProfileBar';
import { ScholarshipCard } from '../components/scholarships/ScholarshipCard';
import { useApp } from '../context/AppContext';
import { MatchingEngine } from '../services/matching';
import type { StudentProfile } from '../types/scholarship';

const EMPTY_FORM: StudentProfile = {
  studentName: '',
  state: '',
  currentClass: '',
  schoolType: '',
  socialCategory: '',
  familyIncome: '',
  hasDisability: 'No',
  parentOccupation: 'None of these',
  academicScore: 'Above 55%',
};

export function FindScholarships() {
  const {
    t,
    isTe,
    activeProfile,
    setActiveProfile,
    clearActiveProfile,
    scholarships,
    showToast,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<StudentProfile>(() =>
    activeProfile ? { ...EMPTY_FORM, ...activeProfile } : { ...EMPTY_FORM }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState<boolean>(Boolean(activeProfile));
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeProfile) {
      setFormData({ ...EMPTY_FORM, ...activeProfile });
    }
  }, [activeProfile]);

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!formData.state) {
        nextErrors.state = isTe
          ? 'దయచేసి రాష్ట్రాన్ని ఎంచుకోండి'
          : 'Please select your current state of schooling.';
      }
      if (!formData.currentClass) {
        nextErrors.currentClass = isTe
          ? 'దయచేసి మీ తరగతిని ఎంచుకోండి'
          : 'Please select your current class or grade.';
      }
      if (!formData.schoolType) {
        nextErrors.schoolType = isTe
          ? 'దయచేసి పాఠశాల రకాన్ని ఎంచుకోండి'
          : 'Please select your school institution type.';
      }
    } else if (targetStep === 2) {
      if (!formData.socialCategory) {
        nextErrors.socialCategory = isTe
          ? 'దయచేసి సామాజిక వర్గాన్ని ఎంచుకోండి'
          : 'Please select your social category.';
      }
      if (!formData.familyIncome) {
        nextErrors.familyIncome = isTe
          ? 'దయచేసి కుటుంబ ఆదాయ పరిధిని ఎంచుకోండి'
          : 'Please select your annual family income range.';
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.values(nextErrors)[0];
      showToast(firstError, 'warning');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }

    const cleaned: StudentProfile = {
      ...formData,
      studentName: formData.studentName.trim(),
    };
    setActiveProfile(cleaned);
    setShowResults(true);
    showToast(
      isTe
        ? 'స్కాలర్‌షిప్ సరిపోలికలు సిద్ధంగా ఉన్నాయి!'
        : 'Scholarship matches generated successfully!'
    );

    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleReset = () => {
    setFormData({ ...EMPTY_FORM });
    setErrors({});
    setStep(1);
    setShowResults(false);
    clearActiveProfile();
  };

  const handleDemoProfilePick = () => {
    setStep(3);
    setErrors({});
    setShowResults(true);
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const evaluatedMatches = useMemo(() => {
    if (!activeProfile) return [];
    return MatchingEngine.matchAll(scholarships, activeProfile).sort(
      (a, b) => b.matchResult.score - a.matchResult.score
    );
  }, [scholarships, activeProfile]);

  const counts = useMemo(() => {
    return {
      potential: evaluatedMatches.filter((s) => s.matchResult.status === 'potential_match').length,
      verify: evaluatedMatches.filter((s) => s.matchResult.status === 'needs_verification').length,
      notMatched: evaluatedMatches.filter((s) => s.matchResult.status === 'not_matched').length,
    };
  }, [evaluatedMatches]);

  const stepsMeta = [
    { num: 1 as const, label: t('stepIndicator1') },
    { num: 2 as const, label: t('stepIndicator2') },
    { num: 3 as const, label: t('stepIndicator3') },
  ];

  const progressWidth = step === 1 ? '0%' : step === 2 ? '50%' : '100%';

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0A2540] to-[#1E40AF] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-blue-200">
            <Link to="/" className="hover:text-white">
              {t('navHome')}
            </Link>
            <span>/</span>
            <span className="text-white">{t('navFind')}</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t('formTitle')}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-blue-100 sm:text-base">{t('formSubtitle')}</p>
        </div>
      </section>

      {/* Demo Quick Bar */}
      <DemoProfileBar onProfileSelect={handleDemoProfilePick} />

      {/* Main Wizard Container */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
            {/* Step Progress Header */}
            <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-6 sm:px-8">
              <div className="relative mx-auto max-w-2xl">
                {/* Connector Track */}
                <div className="absolute left-6 right-6 top-5 h-1 rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
                    style={{ width: progressWidth }}
                  />
                </div>

                <div className="relative flex items-start justify-between">
                  {stepsMeta.map((item) => {
                    const isCompleted = step > item.num;
                    const isActive = step === item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => {
                          if (item.num < step || (item.num === 2 && validateStep(1))) {
                            setStep(item.num);
                          }
                        }}
                        className="group flex flex-col items-center text-center focus:outline-none"
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-all ${isCompleted
                              ? 'border-[#0D9488] bg-[#0D9488] text-white'
                              : isActive
                                ? 'border-[#1E40AF] bg-[#1E40AF] text-white ring-4 ring-blue-100'
                                : 'border-slate-300 bg-white text-slate-500'
                            }`}
                        >
                          {isCompleted ? <Check className="h-5 w-5" /> : item.num}
                        </div>
                        <span
                          className={`mt-2 text-xs font-semibold sm:text-sm ${isActive
                              ? 'text-[#1E40AF]'
                              : isCompleted
                                ? 'text-[#0D9488]'
                                : 'text-slate-500'
                            }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#0A2540]">
                        {isTe ? 'దశ 1: విద్యా మరియు పాఠశాల వివరాలు' : 'Step 1: Academic & School Details'}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {isTe
                          ? 'రాష్ట్ర మరియు కేంద్ర పథకాలను గుర్తించడానికి మీ ప్రాథమిక పాఠశాల వివరాలు అవసరం.'
                          : 'Required fields are marked with *. These help identify state and central scheme eligibility.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Student Name */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="studentName"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldName')}
                        </label>
                        <input
                          id="studentName"
                          type="text"
                          value={formData.studentName}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, studentName: e.target.value }))
                          }
                          placeholder={t('fieldNamePlaceholder')}
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldNameHelp')}</p>
                      </div>

                      {/* State */}
                      <div>
                        <label
                          htmlFor="studentState"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldState')} <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="studentState"
                          value={formData.state}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, state: e.target.value }));
                            setErrors((prev) => ({ ...prev, state: '' }));
                          }}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 ${errors.state
                              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                              : 'border-slate-300 focus:border-[#1E40AF] focus:ring-blue-100'
                            }`}
                        >
                          <option value="">{t('fieldStateSelect')}</option>
                          <option value="Andhra Pradesh">{t('fieldStateAP')}</option>
                          <option value="Telangana">{t('fieldStateTS')}</option>
                          <option value="Other Indian state">{t('fieldStateOther')}</option>
                        </select>
                        {errors.state && (
                          <p className="mt-1 text-xs font-medium text-rose-600">{errors.state}</p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldStateHelp')}</p>
                      </div>

                      {/* Class */}
                      <div>
                        <label
                          htmlFor="currentClass"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldClass')} <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="currentClass"
                          value={formData.currentClass}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, currentClass: e.target.value }));
                            setErrors((prev) => ({ ...prev, currentClass: '' }));
                          }}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 ${errors.currentClass
                              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                              : 'border-slate-300 focus:border-[#1E40AF] focus:ring-blue-100'
                            }`}
                        >
                          <option value="">{t('fieldClassSelect')}</option>
                          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((cls) => (
                            <option key={cls} value={String(cls)}>
                              Class {cls}
                            </option>
                          ))}
                        </select>
                        {errors.currentClass && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.currentClass}
                          </p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldClassHelp')}</p>
                      </div>

                      {/* School Type */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="schoolType"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldSchoolType')} <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="schoolType"
                          value={formData.schoolType}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, schoolType: e.target.value }));
                            setErrors((prev) => ({ ...prev, schoolType: '' }));
                          }}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 ${errors.schoolType
                              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                              : 'border-slate-300 focus:border-[#1E40AF] focus:ring-blue-100'
                            }`}
                        >
                          <option value="">{t('fieldSchoolTypeSelect')}</option>
                          <option value="Government">{t('schoolTypeGovt')}</option>
                          <option value="Government-aided">{t('schoolTypeAided')}</option>
                          <option value="Recognized private school">{t('schoolTypePrivate')}</option>
                          <option value="Not sure">{t('schoolTypeNotSure')}</option>
                        </select>
                        {errors.schoolType && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.schoolType}
                          </p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldSchoolTypeHelp')}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#0A2540]">
                        {isTe ? 'దశ 2: సామాజిక వర్గం & కుటుంబ ఆదాయం' : 'Step 2: Category & Family Income'}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {isTe
                          ? 'ఖచ్చితమైన వివరాలు తెలియకపోతే "తెలియదు" లేదా "చెప్పడానికి ఇష్టపడలేదు" ఎంచుకోవచ్చు.'
                          : 'If you are unsure about an answer, choose "Not sure" or "Prefer not to say" — we will guide you on what to verify.'}
                      </p>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="socialCategory"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldCategory')} <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="socialCategory"
                          value={formData.socialCategory}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, socialCategory: e.target.value }));
                            setErrors((prev) => ({ ...prev, socialCategory: '' }));
                          }}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 ${errors.socialCategory
                              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                              : 'border-slate-300 focus:border-[#1E40AF] focus:ring-blue-100'
                            }`}
                        >
                          <option value="">{t('fieldCategorySelect')}</option>
                          <option value="SC">{t('categorySC')}</option>
                          <option value="ST">{t('categoryST')}</option>
                          <option value="OBC/BC">{t('categoryOBC')}</option>
                          <option value="EBC or another eligible category">{t('categoryEBC')}</option>
                          <option value="Minority">{t('categoryMinority')}</option>
                          <option value="General/Other">{t('categoryGeneral')}</option>
                          <option value="Prefer not to say">{t('categoryPreferNot')}</option>
                        </select>
                        {errors.socialCategory && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.socialCategory}
                          </p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldCategoryHelp')}</p>
                      </div>

                      <div>
                        <label
                          htmlFor="familyIncome"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldIncome')} <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="familyIncome"
                          value={formData.familyIncome}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, familyIncome: e.target.value }));
                            setErrors((prev) => ({ ...prev, familyIncome: '' }));
                          }}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 ${errors.familyIncome
                              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                              : 'border-slate-300 focus:border-[#1E40AF] focus:ring-blue-100'
                            }`}
                        >
                          <option value="">{t('fieldIncomeSelect')}</option>
                          <option value="Below ₹1 lakh">{t('incomeUnder1L')}</option>
                          <option value="₹1 lakh–₹2.5 lakh">{t('income1To25L')}</option>
                          <option value="₹2.5 lakh–₹3.5 lakh">{t('income25To35L')}</option>
                          <option value="Above ₹3.5 lakh">{t('incomeAbove35L')}</option>
                          <option value="Not sure">{t('incomeNotSure')}</option>
                        </select>
                        {errors.familyIncome && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.familyIncome}
                          </p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldIncomeHelp')}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#0A2540]">
                        {isTe
                          ? 'దశ 3: ప్రత్యేక సహాయం, వృత్తి & విద్యా ప్రతిభ'
                          : 'Step 3: Special Support, Occupation & Academics'}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {isTe
                          ? 'దివ్యాంగ విద్యార్థులు మరియు బీడీ/గని/సినీ కార్మికుల పిల్లలకు ప్రత్యేక పథకాలను గుర్తిస్తుంది.'
                          : 'Checks eligibility for disability allowances and Labour Ministry worker-welfare scholarships.'}
                      </p>
                    </div>

                    {/* Disability Radio Cards */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#0A2540]">
                        {t('fieldDisability')} <span className="text-rose-600">*</span>
                      </label>
                      <div className="space-y-2.5">
                        {[
                          { value: 'Yes', label: t('disabilityYes') },
                          { value: 'No', label: t('disabilityNo') },
                          { value: 'Prefer not to say', label: t('disabilityPreferNot') },
                        ].map((opt) => {
                          const selected = formData.hasDisability === opt.value;
                          return (
                            <label
                              key={opt.value}
                              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-all ${selected
                                  ? 'border-[#1E40AF] bg-blue-50/70 text-[#0A2540] ring-1 ring-[#1E40AF]'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                                }`}
                            >
                              <input
                                type="radio"
                                name="hasDisability"
                                value={opt.value}
                                checked={selected}
                                onChange={(e) =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    hasDisability: e.target.value,
                                  }))
                                }
                                className="h-4 w-4 accent-[#1E40AF]"
                              />
                              <span className="text-sm font-medium">{opt.label}</span>
                            </label>
                          );
                        })}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-500">{t('fieldDisabilityHelp')}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Parent Occupation */}
                      <div>
                        <label
                          htmlFor="parentOccupation"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldOccupation')}
                        </label>
                        <select
                          id="parentOccupation"
                          value={formData.parentOccupation}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, parentOccupation: e.target.value }))
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-blue-100"
                        >
                          <option value="None of these">{t('occupationNone')}</option>
                          <option value="Beedi worker">{t('occupationBeedi')}</option>
                          <option value="Eligible mine worker">{t('occupationMine')}</option>
                          <option value="Cine worker">{t('occupationCine')}</option>
                          <option value="Not sure">{t('occupationNotSure')}</option>
                        </select>
                        <p className="mt-1.5 text-xs text-slate-500">{t('fieldOccupationHelp')}</p>
                      </div>

                      {/* Academic Performance */}
                      <div>
                        <label
                          htmlFor="academicScore"
                          className="mb-1.5 block text-sm font-semibold text-[#0A2540]"
                        >
                          {t('fieldAcademicPerf')}
                        </label>
                        <select
                          id="academicScore"
                          value={formData.academicScore}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, academicScore: e.target.value }))
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-blue-100"
                        >
                          <option value="Above 55%">{t('academicPass55')}</option>
                          <option value="NMMS qualified">{t('academicPassExam')}</option>
                          <option value="General pass">{t('academicGeneral')}</option>
                        </select>
                        <p className="mt-1.5 text-xs text-slate-500">
                          {t('fieldAcademicPerfHelp')}
                        </p>
                      </div>
                    </div>

                    {/* Privacy Notice */}
                    <div className="flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-xs leading-relaxed text-teal-950">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                      <div>
                        <strong>
                          {isTe ? 'గోప్యత & భద్రత హామీ: ' : 'Privacy & Integrity Guarantee: '}
                        </strong>
                        {isTe
                          ? 'స్కాలర్ గేట్ 100% మీ బ్రౌజర్‌లోనే పనిచేస్తుంది. ఆధార్ నంబర్లు, బ్యాంక్ వివరాలు లేదా సర్టిఫికెట్ల అప్‌లోడ్‌ను ఎప్పుడూ అడగము.'
                          : 'SCHOLAR GATE runs 100% locally in your browser. We never collect Aadhaar numbers, bank account details, caste certificates, or document uploads.'}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Wizard Footer Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{t('btnReset')}</span>
                </button>

                <div className="flex items-center gap-2.5">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-slate-50 sm:text-sm"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>{t('btnPrev')}</span>
                    </button>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E40AF] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] sm:text-sm"
                    >
                      <span>{t('btnNext')}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E] sm:text-sm"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>{t('btnFind')}</span>
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Personalized Match Results Section */}
      {showResults && activeProfile && (
        <section
          ref={resultsRef}
          className="border-t border-slate-200 bg-white py-12 sm:py-16"
          id="wizard-results"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Results Header & Summary */}
            <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#1E40AF] px-2.5 py-0.5 text-xs font-semibold text-white">
                  <ClipboardList className="h-3.5 w-3.5" />
                  <span>{t('activeProfileEvaluating')}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#0A2540] sm:text-2xl">
                  {activeProfile.studentName
                    ? `${activeProfile.studentName} — `
                    : ''}
                  {t('resultsTitle')}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                  Class {activeProfile.currentClass} • {activeProfile.socialCategory} •{' '}
                  {activeProfile.state} • {activeProfile.familyIncome} • {activeProfile.schoolType}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    window.scrollTo({ top: 140, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>{t('btnEditProfile')}</span>
                </button>
                <Link
                  to="/scholarships"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  <span>{isTe ? 'కేటలాగ్ & ఫిల్టర్లు చూడండి' : 'Open Full Catalog & Filters'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* 3 Summary Stat Pills */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                <div>
                  <div className="text-xl font-extrabold text-emerald-900">{counts.potential}</div>
                  <div className="text-xs font-semibold text-emerald-700">
                    {t('badgePotentialMatch')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                <AlertCircle className="h-6 w-6 text-amber-600" />
                <div>
                  <div className="text-xl font-extrabold text-amber-900">{counts.verify}</div>
                  <div className="text-xs font-semibold text-amber-700">
                    {t('badgeNeedsVerification')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4">
                <XCircle className="h-6 w-6 text-rose-600" />
                <div>
                  <div className="text-xl font-extrabold text-rose-900">{counts.notMatched}</div>
                  <div className="text-xs font-semibold text-rose-700">
                    {t('badgeNotMatched')}
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mb-8 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{t('resultsDisclaimer')}</span>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {evaluatedMatches.map((scheme) => (
                <ScholarshipCard key={scheme.id} scheme={scheme} hasProfile />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
