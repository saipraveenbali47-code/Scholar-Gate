import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  GraduationCap,
  Info,
  ListChecks,
  RotateCcw,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  formatClassRange,
  formatIncomeLimit,
  getDisplayAuthority,
  getDisplayBeneficiary,
  getDisplayTitle,
} from '../../utils/format';
import { StatusBadge } from '../ui/StatusBadge';

export function ScholarshipDetailsModal() {
  const {
    selectedScholarship,
    closeDetailsModal,
    isTe,
    t,
    activeProfile,
    isBookmarked,
    toggleBookmark,
    getChecklist,
    toggleChecklistItem,
    resetChecklist,
  } = useApp();

  useEffect(() => {
    if (!selectedScholarship) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDetailsModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedScholarship, closeDetailsModal]);

  if (!selectedScholarship) return null;

  const scheme = selectedScholarship;
  const saved = isBookmarked(scheme.id);
  const checklistState = getChecklist(scheme.id);
  const docs = scheme.requiredDocuments || [];
  const checkedCount = docs.filter((_, idx) => Boolean(checklistState[idx])).length;
  const progressPct = docs.length > 0 ? Math.round((checkedCount / docs.length) * 100) : 0;

  const title = getDisplayTitle(scheme, isTe);
  const authority = getDisplayAuthority(scheme, isTe);
  const beneficiary = getDisplayBeneficiary(scheme, isTe);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDetailsModal}
          className="fixed inset-0 bg-[#0A2540]/65 backdrop-blur-xs"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-7 sm:py-5">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {activeProfile ? (
                  <StatusBadge
                    status={scheme.matchResult.status}
                    score={scheme.matchResult.score}
                    showScore
                  />
                ) : (
                  <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#1E40AF]">
                    {scheme.coverage}
                  </span>
                )}
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                  {formatClassRange(scheme.eligibleClasses, isTe)}
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                  {formatIncomeLimit(scheme.incomeLimitINR, isTe)}
                </span>
              </div>
              <h2
                id="details-modal-title"
                className="font-display text-lg font-bold leading-snug text-[#0A2540] sm:text-xl"
              >
                {title}
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{authority}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => toggleBookmark(scheme.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  saved
                    ? 'border-[#0D9488] bg-teal-50 text-[#0D9488]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">{saved ? t('btnSaved') : t('btnSave')}</span>
              </button>

              <button
                type="button"
                onClick={closeDetailsModal}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            {/* Match Evaluation Box */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0A2540]">
                {isTe ? 'పోర్టల్ సరిపోలిక నివేదిక' : 'Rule-Based Match Evaluation'}
              </div>
              <p className="text-sm font-medium text-slate-700">{scheme.matchResult.explanation}</p>

              {scheme.matchResult.matchedCriteria.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {scheme.matchResult.matchedCriteria.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-emerald-800">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {scheme.matchResult.unmatchedCriteria.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {scheme.matchResult.unmatchedCriteria.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs font-medium text-rose-700">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {scheme.matchResult.verificationItems.length > 0 && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                    <span>{isTe ? 'ధృవీకరించాల్సినవి:' : 'Items to Verify on Official Portal:'}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-amber-800">
                    {scheme.matchResult.verificationItems.map((item, i) => (
                      <li key={i} className="pl-2">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Scheme Purpose & Benefits */}
            <section>
              <h3 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-[#0A2540]">
                <Info className="h-4 w-4 text-[#1E40AF]" />
                <span>{t('modalPurpose')}</span>
              </h3>
              <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 text-sm leading-relaxed text-slate-700">
                <p className="mb-2">
                  <strong className="text-[#0A2540]">
                    {isTe ? 'లబ్ధిదారుల సమూహం: ' : 'Target Beneficiary: '}
                  </strong>
                  {beneficiary}
                </p>
                <p>{scheme.benefitDescription}</p>
                {scheme.eligibilityNotes && (
                  <p className="mt-2 border-t border-blue-100 pt-2 text-xs text-slate-600">
                    <strong>{isTe ? 'ముఖ్య గమనిక: ' : 'Eligibility Note: '}</strong>
                    {scheme.eligibilityNotes}
                  </p>
                )}
              </div>
            </section>

            {/* Academic & School Conditions */}
            {scheme.academicCriteria?.length > 0 && (
              <section>
                <h3 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-[#0A2540]">
                  <GraduationCap className="h-4 w-4 text-[#1E40AF]" />
                  <span>{t('modalAcademicConditions')}</span>
                </h3>
                <ul className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                  {scheme.academicCriteria.map((cond, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Interactive Document Checklist */}
            <section className="rounded-2xl border border-teal-200/80 bg-teal-50/35 p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0A2540]">
                    <ListChecks className="h-4 w-4 text-[#0D9488]" />
                    <span>{t('modalChecklistTitle')}</span>
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">{t('modalChecklistSubtitle')}</p>
                </div>

                <button
                  type="button"
                  onClick={() => resetChecklist(scheme.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t('btnResetChecklist')}</span>
                </button>
              </div>

              {/* Progress bar */}
              {docs.length > 0 && (
                <div className="mb-3.5">
                  <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#0A2540]">
                    <span>
                      {checkedCount} / {docs.length}{' '}
                      {isTe ? 'పత్రాలు సిద్ధం' : 'documents ready'}
                    </span>
                    <span className="text-[#0D9488]">{progressPct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-teal-100">
                    <div
                      className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {docs.map((doc, idx) => {
                  const isChecked = Boolean(checklistState[idx]);
                  return (
                    <label
                      key={idx}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-all ${
                        isChecked
                          ? 'border-teal-300 bg-white/90 text-slate-500'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-teal-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => toggleChecklistItem(scheme.id, idx, e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0D9488] accent-[#0D9488]"
                      />
                      <span className={isChecked ? 'line-through opacity-75' : 'font-medium'}>
                        {doc}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Step-by-Step How to Apply */}
            {scheme.howToApply?.length > 0 && (
              <section>
                <h3 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-[#0A2540]">
                  <ClipboardCheck className="h-4 w-4 text-[#1E40AF]" />
                  <span>{t('modalHowToApply')}</span>
                </h3>
                <ol className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4">
                  {scheme.howToApply.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-[#1E40AF]">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Official Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={scheme.officialInformationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0A2540] transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-[#1E40AF]"
              >
                <span>{t('modalOfficialInfo')}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={scheme.officialApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 rounded-xl bg-[#1E40AF] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
              >
                <span>{t('modalOfficialApply')}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>

            {/* Notice */}
            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-600">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <span>{t('modalNotice')}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-7">
            <div className="text-xs text-slate-500">
              <span>{t('modalLastVerified')} </span>
              <strong className="text-[#0A2540]">{scheme.lastVerifiedDate || '2026-03-15'}</strong>
            </div>
            <button
              type="button"
              onClick={closeDetailsModal}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              {t('btnClose')}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

