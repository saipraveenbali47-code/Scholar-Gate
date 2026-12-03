import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  FilterX,
  Info,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { DemoProfileBar } from '../components/navigation/DemoProfileBar';
import { ScholarshipCard } from '../components/scholarships/ScholarshipCard';
import { useApp } from '../context/AppContext';
import type { ScholarshipFilters, SortOption } from '../types/scholarship';

export function ScholarshipCatalog() {
  const {
    t,
    isTe,
    evaluatedScholarships,
    activeProfile,
    clearActiveProfile,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<ScholarshipFilters>(() => ({
    state: searchParams.get('state') || '',
    class: searchParams.get('class') || '',
    category: searchParams.get('category') || '',
    status: searchParams.get('status') || '',
    search: searchParams.get('search') || '',
  }));

  const [sortBy, setSortBy] = useState<SortOption>('score');

  // Sync URL query params into filter state when navigating via links
  useEffect(() => {
    const paramState = searchParams.get('state') || '';
    const paramClass = searchParams.get('class') || '';
    const paramCategory = searchParams.get('category') || '';
    const paramStatus = searchParams.get('status') || '';
    const paramSearch = searchParams.get('search') || '';

    setFilters({
      state: paramState,
      class: paramClass,
      category: paramCategory,
      status: paramStatus,
      search: paramSearch,
    });
  }, [searchParams]);

  const updateFilter = (key: keyof ScholarshipFilters, value: string) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      const nextParams = new URLSearchParams();
      if (next.state) nextParams.set('state', next.state);
      if (next.class) nextParams.set('class', next.class);
      if (next.category) nextParams.set('category', next.category);
      if (next.status) nextParams.set('status', next.status);
      if (next.search) nextParams.set('search', next.search);
      setSearchParams(nextParams, { replace: true });
      return next;
    });
  };

  const resetFilters = () => {
    setFilters({ state: '', class: '', category: '', status: '', search: '' });
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = Boolean(
    filters.state || filters.class || filters.category || filters.status || filters.search
  );

  const filteredScholarships = useMemo(() => {
    const searchLower = filters.search.trim().toLowerCase();

    const filtered = evaluatedScholarships.filter((item) => {
      if (filters.state) {
        const cov = (item.coverage || '').toLowerCase();
        if (filters.state === 'All India') {
          if (cov !== 'all india') return false;
        } else if (cov !== 'all india' && !cov.includes(filters.state.toLowerCase())) {
          return false;
        }
      }

      if (filters.class) {
        const clsNum = parseInt(filters.class, 10);
        if (!item.eligibleClasses.includes(clsNum)) return false;
      }

      if (filters.category) {
        if (
          item.categories.length > 0 &&
          !item.categories.includes(filters.category) &&
          !item.categories.includes('General')
        ) {
          return false;
        }
      }

      if (filters.status) {
        if (item.matchResult.status !== filters.status) return false;
      }

      if (searchLower) {
        const hay = `${item.name} ${item.nameTe || ''} ${item.administeringAuthority} ${
          item.benefitDescription
        } ${item.coverage} ${item.beneficiaryGroup || ''}`.toLowerCase();
        if (!hay.includes(searchLower)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'score') {
        return (b.matchResult.score || 0) - (a.matchResult.score || 0);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'class') {
        const minA = Math.min(...(a.eligibleClasses || [0]));
        const minB = Math.min(...(b.eligibleClasses || [0]));
        return minA - minB;
      }
      return 0;
    });
  }, [evaluatedScholarships, filters, sortBy]);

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
            <span className="text-white">{t('navBrowse')}</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t('resultsTitle')}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-blue-100 sm:text-base">
            {t('resultsSubtitle')}
          </p>
        </div>
      </section>

      {/* Demo Profile Quick Bar */}
      <DemoProfileBar />

      {/* Main Catalog Content */}
      <section className="py-8 sm:py-10" id="results">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Active Profile Banner */}
          {activeProfile ? (
            <div className="mb-5 flex flex-col justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-3 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{t('activeProfileEvaluating')}</span>
                </span>
                <span className="text-sm font-medium text-[#0A2540]">
                  <strong>{activeProfile.studentName || (isTe ? 'విద్యార్థి' : 'Student')}</strong>
                  {' • '}Class {activeProfile.currentClass || '—'}
                  {' • '}
                  {activeProfile.socialCategory || '—'}
                  {' • '}
                  {activeProfile.state || '—'}
                  {' • '}
                  {activeProfile.familyIncome || '—'}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  to="/find-scholarships"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>{t('btnEditProfile')}</span>
                </Link>
                <button
                  type="button"
                  onClick={clearActiveProfile}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{t('btnClearProfile')}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-5 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-start gap-3 sm:items-center">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1E40AF] sm:mt-0" />
                <p className="text-sm font-medium text-[#0A2540]">{t('activeProfileNone')}</p>
              </div>
              <Link
                to="/find-scholarships"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t('btnStartForm')}</span>
              </Link>
            </div>
          )}

          {/* Preliminary Guidance Disclaimer */}
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{t('resultsDisclaimer')}</span>
          </div>

          {/* Search & Filters Panel */}
          <div className="mb-7 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
            {/* Search Input */}
            <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2 focus-within:border-[#1E40AF] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
              <Search className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                placeholder={t('heroQuickSearchPlaceholder')}
                className="w-full bg-transparent px-3 py-1 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => updateFilter('search', '')}
                  aria-label="Clear search"
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Filter Selects & Sort */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4 lg:flex lg:flex-wrap lg:items-center">
                <select
                  aria-label={t('filterStateAll')}
                  value={filters.state}
                  onChange={(e) => updateFilter('state', e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none sm:text-sm"
                >
                  <option value="">{t('filterStateAll')}</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Telangana">Telangana</option>
                  <option value="All India">All India Central</option>
                </select>

                <select
                  aria-label={t('filterClassAll')}
                  value={filters.class}
                  onChange={(e) => updateFilter('class', e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none sm:text-sm"
                >
                  <option value="">{t('filterClassAll')}</option>
                  {Array.from({ length: 12 }, (_, idx) => idx + 1).map((cls) => (
                    <option key={cls} value={String(cls)}>
                      Class {cls}
                    </option>
                  ))}
                </select>

                <select
                  aria-label={t('filterCategoryAll')}
                  value={filters.category}
                  onChange={(e) => updateFilter('category', e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none sm:text-sm"
                >
                  <option value="">{t('filterCategoryAll')}</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="OBC">OBC / BC</option>
                  <option value="EBC">EBC / DNT</option>
                  <option value="Minority">Minority</option>
                  <option value="General">General</option>
                </select>

                <select
                  aria-label={t('filterStatusAll')}
                  value={filters.status}
                  onChange={(e) => updateFilter('status', e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none sm:text-sm"
                >
                  <option value="">{t('filterStatusAll')}</option>
                  <option value="potential_match">{t('badgePotentialMatch')}</option>
                  <option value="needs_verification">{t('badgeNeedsVerification')}</option>
                  <option value="not_matched">{t('badgeNotMatched')}</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                  <select
                    aria-label="Sort scholarships"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none sm:text-sm"
                  >
                    <option value="score">{t('sortScore')}</option>
                    <option value="name">{t('sortName')}</option>
                    <option value="class">{t('sortClass')}</option>
                  </select>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-slate-500">
                    {isTe
                      ? `${filteredScholarships.length} పథకాలు చూపబడుతున్నాయి`
                      : `Showing ${filteredScholarships.length} schemes`}
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                    >
                      <FilterX className="h-3.5 w-3.5" />
                      <span>{isTe ? 'క్లియర్' : 'Reset'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid or Empty State */}
          {filteredScholarships.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0A2540]">
                {isTe
                  ? 'ఎంచుకున్న ఫిల్టర్లకు సరిపోయే స్కాలర్‌షిప్‌లు లేవు'
                  : 'No scholarships match your current filters'}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                {isTe
                  ? 'మీ శోధన పదాలను మార్చండి లేదా అన్ని ఫిల్టర్లను క్లియర్ చేసి తిరిగి చూడండి.'
                  : 'Try clearing one or more filters or searching with a broader keyword.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <FilterX className="h-4 w-4" />
                <span>{isTe ? 'అన్ని ఫిల్టర్లు క్లియర్ చేయండి' : 'Clear All Filters'}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredScholarships.map((scheme) => (
                <ScholarshipCard
                  key={scheme.id}
                  scheme={scheme}
                  hasProfile={Boolean(activeProfile)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

