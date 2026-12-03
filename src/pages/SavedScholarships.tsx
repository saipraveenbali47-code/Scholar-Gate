import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookmarkX,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  ListChecks,
  RotateCcw,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useApp } from '../context/AppContext';
import {
  formatBenefitAmount,
  formatClassRange,
  formatIncomeLimit,
  getDisplayAuthority,
  getDisplayTitle,
} from '../utils/format';

export function SavedScholarships() {
  const {
    t,
    isTe,
    bookmarks,
    evaluatedScholarships,
    activeProfile,
    toggleBookmark,
    getChecklist,
    toggleChecklistItem,
    resetChecklist,
    openDetailsModal,
  } = useApp();

  const savedSchemes = useMemo(
    () => evaluatedScholarships.filter((s) => bookmarks.includes(s.id)),
    [evaluatedScholarships, bookmarks]
  );

  const checklistSummary = useMemo(() => {
    let totalDocs = 0;
    let readyDocs = 0;
    savedSchemes.forEach((scheme) => {
      const docs = scheme.requiredDocuments || [];
      const state = getChecklist(scheme.id);
      totalDocs += docs.length;
      readyDocs += docs.filter((_, idx) => Boolean(state[idx])).length;
    });
    const pct = totalDocs > 0 ? Math.round((readyDocs / totalDocs) * 100) : 0;
    return { totalDocs, readyDocs, pct };
  }, [savedSchemes, getChecklist]);

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0A2540] to-[#1E40AF] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-blue-200">
            <Link to="/" className="hover:text-white">
              {t('navHome')}
            </Link>
            <span>/</span>
            <span className="text-white">{t('navSaved')}</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t('savedTitle')}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-blue-100 sm:text-base">{t('savedSubtitle')}</p>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Summary Stats Strip */}
          {savedSchemes.length > 0 && (
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1E40AF]">
                  <Bookmark className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#0A2540]">
                    {savedSchemes.length}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {isTe ? 'సేవ్ చేసిన స్కాలర్‌షిప్‌లు' : 'Saved Scholarships'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                  <ListChecks className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#0A2540]">
                    {checklistSummary.readyDocs} / {checklistSummary.totalDocs}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {isTe ? 'సిద్ధమైన పత్రాలు' : 'Checklist Documents Ready'}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0A2540]">
                  <span>{isTe ? 'మొత్తం డాక్యుమెంట్ ప్రోగ్రెస్' : 'Overall Readiness'}</span>
                  <span className="text-[#0D9488]">{checklistSummary.pct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
                    style={{ width: `${checklistSummary.pct}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Saved Cards or Empty State */}
          {savedSchemes.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-xs">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1E40AF]">
                <Bookmark className="h-7 w-7" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0A2540]">
                {t('savedEmptyTitle')}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
                {t('savedEmptyDesc')}
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to="/scholarships"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>{t('heroCtaBrowse')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/find-scholarships"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-slate-50"
                >
                  <Sparkles className="h-4 w-4 text-[#0D9488]" />
                  <span>{t('heroCtaFind')}</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {savedSchemes.map((scheme) => {
                const title = getDisplayTitle(scheme, isTe);
                const authority = getDisplayAuthority(scheme, isTe);
                const docs = scheme.requiredDocuments || [];
                const checklist = getChecklist(scheme.id);
                const readyCount = docs.filter((_, idx) => Boolean(checklist[idx])).length;
                const progressPct = docs.length > 0 ? Math.round((readyCount / docs.length) * 100) : 0;

                return (
                  <article
                    key={scheme.id}
                    className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
                  >
                    {/* Top Row */}
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {activeProfile ? (
                          <StatusBadge
                            status={scheme.matchResult.status}
                            score={scheme.matchResult.score}
                            showScore
                          />
                        ) : (
                          <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#1E40AF]">
                            {scheme.coverage}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                          <GraduationCap className="h-3.5 w-3.5 text-[#0D9488]" />
                          {formatClassRange(scheme.eligibleClasses, isTe)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(scheme.id)}
                        title={isTe ? 'సేవ్ నుండి తీసివేయండి' : 'Remove bookmark'}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
                      >
                        <BookmarkX className="h-3.5 w-3.5" />
                        <span>{isTe ? 'తొలగించు' : 'Remove'}</span>
                      </button>
                    </div>

                    {/* Title & Meta */}
                    <h2 className="font-display text-lg font-bold leading-snug text-[#0A2540]">
                      {title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-slate-500">{authority}</p>

                    <div className="my-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-[#1E40AF]">
                        <Wallet className="h-4 w-4 text-[#0D9488]" />
                        <span>{formatBenefitAmount(scheme, isTe)}</span>
                      </div>
                      <div className="text-slate-600">
                        <span className="text-slate-500">
                          {isTe ? 'ఆదాయ పరిమితి: ' : 'Income Cap: '}
                        </span>
                        <strong>{formatIncomeLimit(scheme.incomeLimitINR, isTe)}</strong>
                      </div>
                    </div>

                    {/* Interactive Document Checklist inside Saved Card */}
                    <div className="mb-5 flex-1 rounded-xl border border-teal-200/80 bg-teal-50/35 p-4">
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A2540]">
                          <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                          <span>
                            {isTe ? 'డాక్యుమెంట్ చెక్‌లిస్ట్' : 'Document Checklist'} ({readyCount}/
                            {docs.length})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => resetChecklist(scheme.id)}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-white hover:text-[#0A2540]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>{isTe ? 'రీసెట్' : 'Reset'}</span>
                        </button>
                      </div>

                      <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-teal-100">
                        <div
                          className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <div className="space-y-1.5">
                        {docs.map((doc, idx) => {
                          const isChecked = Boolean(checklist[idx]);
                          return (
                            <label
                              key={idx}
                              className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                                isChecked
                                  ? 'border-teal-200 bg-white/80 text-slate-400'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) =>
                                  toggleChecklistItem(scheme.id, idx, e.target.checked)
                                }
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#0D9488]"
                              />
                              <span className={isChecked ? 'line-through' : 'font-medium'}>
                                {doc}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex flex-col gap-2.5 border-t border-slate-100 pt-4 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => openDetailsModal(scheme)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t('btnViewDetails')}</span>
                      </button>

                      <a
                        href={scheme.officialApplicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-blue-300 hover:bg-blue-50"
                      >
                        <span>{t('btnApply')}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

