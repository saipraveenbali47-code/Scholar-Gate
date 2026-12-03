import {
  Bookmark,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Users,
  Wallet,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { EvaluatedScholarship } from '../../types/scholarship';
import {
  formatBenefitAmount,
  formatClassRange,
  formatIncomeLimit,
  getDisplayAuthority,
  getDisplayBeneficiary,
  getDisplayTitle,
} from '../../utils/format';
import { StatusBadge } from '../ui/StatusBadge';

interface ScholarshipCardProps {
  scheme: EvaluatedScholarship;
  hasProfile: boolean;
}

export function ScholarshipCard({ scheme, hasProfile }: ScholarshipCardProps) {
  const { isTe, t, isBookmarked, toggleBookmark, openDetailsModal } = useApp();
  const saved = isBookmarked(scheme.id);

  const title = getDisplayTitle(scheme, isTe);
  const authority = getDisplayAuthority(scheme, isTe);
  const beneficiary = getDisplayBeneficiary(scheme, isTe);
  const classRange = formatClassRange(scheme.eligibleClasses, isTe);
  const incomeLimit = formatIncomeLimit(scheme.incomeLimitINR, isTe);
  const benefitAmount = formatBenefitAmount(scheme, isTe);

  const statusStyles = {
    potential_match: 'border-emerald-200/80 bg-emerald-50/70 text-emerald-900',
    needs_verification: 'border-amber-200/80 bg-amber-50/70 text-amber-900',
    not_matched: 'border-rose-200/80 bg-rose-50/70 text-rose-900',
  }[scheme.matchResult.status];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-6">
      {/* Top Row: Match Status + Bookmark */}
      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {hasProfile ? (
            <StatusBadge
              status={scheme.matchResult.status}
              score={scheme.matchResult.score}
              showScore
            />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#1E40AF]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{scheme.coverage}</span>
            </span>
          )}
          {scheme.demoOnly && (
            <span className="rounded-full border border-purple-200 bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-700">
              Demo Record
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(scheme.id)}
          aria-label={saved ? t('btnSaved') : t('btnSave')}
          title={saved ? t('btnSaved') : t('btnSave')}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all ${
            saved
              ? 'border-[#0D9488] bg-teal-50 text-[#0D9488] shadow-xs'
              : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-blue-300 hover:bg-blue-50 hover:text-[#1E40AF]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Title & Authority */}
      <div className="mb-3.5">
        <h3 className="font-display text-lg font-bold leading-snug text-[#0A2540] transition-colors group-hover:text-[#1E40AF]">
          {title}
        </h3>
        <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-relaxed text-slate-500">
          <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>{authority}</span>
        </p>
      </div>

      {/* Match Explanation when profile active, otherwise short benefit summary */}
      {hasProfile ? (
        <div className={`mb-4 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${statusStyles}`}>
          <span className="font-semibold">
            {isTe ? 'పోర్టల్ గమనిక: ' : 'Match Note: '}
          </span>
          {scheme.matchResult.explanation}
        </div>
      ) : (
        <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {scheme.benefitDescription}
        </p>
      )}

      {/* Key Metrics Grid */}
      <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <Wallet className="h-3 w-3 shrink-0 text-[#0D9488]" />
            <span className="truncate">{isTe ? 'ఆర్థిక సహాయం' : 'Award Benefit'}</span>
          </div>
          <div className="mt-0.5 break-words text-sm font-bold text-[#1E40AF]">{benefitAmount}</div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <GraduationCap className="h-3 w-3 shrink-0 text-[#0D9488]" />
            <span className="truncate">{isTe ? 'తరగతులు' : 'Classes'}</span>
          </div>
          <div className="mt-0.5 break-words text-sm font-semibold text-[#0A2540]">{classRange}</div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
            <span className="truncate">{isTe ? 'పరిధి' : 'Coverage'}</span>
          </div>
          <div className="mt-0.5 break-words text-xs font-semibold text-slate-700">{scheme.coverage}</div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <Users className="h-3 w-3 shrink-0 text-slate-400" />
            <span className="truncate">{isTe ? 'గరిష్ట ఆదాయం' : 'Income Limit'}</span>
          </div>
          <div className="mt-0.5 break-words text-xs font-semibold text-slate-700">{incomeLimit}</div>
        </div>
      </div>

      {/* Category Tags & Beneficiary */}
      <div className="mb-5 space-y-2">
        <div className="text-xs text-slate-600">
          <span className="font-semibold text-slate-700">
            {isTe ? 'లబ్ధిదారులు: ' : 'Target: '}
          </span>
          {beneficiary}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {scheme.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {cat}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-[#0D9488]">
            <Calendar className="h-3 w-3" />
            <span>{scheme.applicationStatus}</span>
          </span>
        </div>
      </div>

      {/* Footer Actions pinned to bottom */}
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
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-blue-300 hover:bg-blue-50"
          title="Opens official government portal in a new tab"
        >
          <span>{t('btnApply')}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

