import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Landmark,
  Languages,
  Lock,
  MapPin,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { DemoProfileBar } from '../components/navigation/DemoProfileBar';
import { useApp } from '../context/AppContext';

export function Home() {
  const { t, isTe, scholarships, openDetailsModal, loadDemoProfile } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatePill, setSelectedStatePill] = useState('');
  const navigate = useNavigate();

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedStatePill) params.set('state', selectedStatePill);
    navigate(`/scholarships${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handleQuickStateClick = (stateVal: string) => {
    setSelectedStatePill(stateVal);
    const params = new URLSearchParams();
    if (stateVal) params.set('state', stateVal);
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    navigate(`/scholarships${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handleViewFeaturedDetails = (id: string) => {
    const found = scholarships.find((s) => s.id === id);
    if (found) openDetailsModal(found);
  };

  const handleFeaturedCheckEligibility = (profileId: string) => {
    loadDemoProfile(profileId);
    navigate('/scholarships');
  };

  const featuredSchemes = [
    {
      id: 'nmmss',
      badge: isTe ? 'అఖిల భారత • మెరిట్-కమ్-మీన్స్' : 'All India • Merit-cum-Means',
      badgeStyle: 'bg-blue-50 text-[#1E40AF] border-blue-200',
      title: isTe ? 'నేషనల్ మీన్స్-కమ్-మెరిట్ స్కాలర్‌షిప్ (NMMSS)' : 'National Means-cum-Merit Scholarship (NMMSS)',
      authority: isTe ? 'విద్యా మంత్రిత్వ శాఖ, భారత ప్రభుత్వం' : 'Ministry of Education, Govt of India',
      amountLabel: isTe ? 'వార్షిక ఉపకార వేతనం' : 'Annual Stipend',
      amount: '₹12,000 / year',
      classes: isTe ? '8 నుండి 12వ తరగతి' : 'Classes 8 to 12',
      income: '₹3,50,000/yr',
      target: isTe ? 'గ్రామీణ & EWS విద్యార్థులు' : 'Rural & EWS Students',
      demoProfileId: 'profile_a',
    },
    {
      id: 'ap_jnanabhumi_prematric',
      badge: isTe ? 'ఆంధ్రప్రదేశ్ • రాష్ట్ర సంక్షేమం' : 'Andhra Pradesh • State Welfare',
      badgeStyle: 'bg-amber-50 text-amber-800 border-amber-200',
      title: isTe ? 'AP జ్ఞానభూమి ప్రీ-మెట్రిక్ స్కాలర్‌షిప్' : 'AP JnanaBhumi Pre-Matric Scholarship',
      authority: isTe ? 'సంఘ సంక్షేమ శాఖ, ఏపీ ప్రభుత్వం' : 'Social & BC Welfare Depts, Govt of AP',
      amountLabel: isTe ? 'వార్షిక సహాయం' : 'Annual Support',
      amount: '₹1,000 – ₹3,500 / year',
      classes: isTe ? '5 నుండి 10వ తరగతి' : 'Classes 5 to 10',
      income: '₹2,50,000/yr',
      target: 'SC / ST / BC / Minorities',
      demoProfileId: 'profile_a',
    },
    {
      id: 'telangana_epass_prematric',
      badge: isTe ? 'తెలంగాణ • రాష్ట్ర సంక్షేమం' : 'Telangana • State Welfare',
      badgeStyle: 'bg-teal-50 text-[#0D9488] border-teal-200',
      title: isTe ? 'తెలంగాణ ePASS ప్రీ-మెట్రిక్ స్కాలర్‌షిప్' : 'Telangana ePASS Pre-Matric Scholarship',
      authority: isTe ? 'సంక్షేమ శాఖలు, తెలంగాణ ప్రభుత్వం' : 'Welfare Departments, Govt of Telangana',
      amountLabel: isTe ? 'వార్షిక సహాయం' : 'Annual Support',
      amount: 'Up to ₹3,500 / year',
      classes: isTe ? '5 నుండి 10వ తరగతి' : 'Classes 5 to 10',
      income: '₹2,00,000/yr',
      target: 'SC / ST / BC / Disabled',
      demoProfileId: 'profile_b',
    },
    {
      id: 'pmyasasvi_prematric',
      badge: isTe ? 'అఖిల భారత • DBT సంక్షేమం' : 'All India • DBT Welfare',
      badgeStyle: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      title: isTe ? 'PM యశస్వి ప్రీ-మెట్రిక్ స్కాలర్‌షిప్' : 'PM YASASVI Pre-Matric Scholarship',
      authority: isTe ? 'సామాజిక న్యాయ మంత్రిత్వ శాఖ, GoI' : 'Ministry of Social Justice & Empowerment, GoI',
      amountLabel: isTe ? 'ప్రత్యక్ష DBT భత్యం' : 'Direct DBT Allowance',
      amount: '₹4,000 / year',
      classes: isTe ? '9 & 10వ తరగతి' : 'Classes 9 & 10',
      income: '₹2,50,000/yr',
      target: 'OBC / EBC / DNT Students',
      demoProfileId: 'profile_b',
    },
  ];

  const categories = [
    {
      title: t('catScTitle'),
      desc: t('catScDesc'),
      icon: Users,
      accent: 'bg-blue-50 text-[#1E40AF] border-blue-200',
      to: '/scholarships?category=SC',
    },
    {
      title: t('catObcTitle'),
      desc: t('catObcDesc'),
      icon: GraduationCap,
      accent: 'bg-teal-50 text-[#0D9488] border-teal-200',
      to: '/scholarships?category=OBC',
    },
    {
      title: t('catMeritTitle'),
      desc: t('catMeritDesc'),
      icon: Award,
      accent: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      to: '/scholarships?search=NMMSS',
    },
    {
      title: t('catDisabilityTitle'),
      desc: t('catDisabilityDesc'),
      icon: Accessibility,
      accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      to: '/scholarships?search=Disabilities',
    },
    {
      title: t('catMinorityTitle'),
      desc: t('catMinorityDesc'),
      icon: BookOpen,
      accent: 'bg-amber-50 text-amber-700 border-amber-200',
      to: '/scholarships?category=Minority',
    },
    {
      title: t('catWorkersTitle'),
      desc: t('catWorkersDesc'),
      icon: Briefcase,
      accent: 'bg-slate-100 text-[#0A2540] border-slate-300',
      to: '/scholarships?search=Beedi',
    },
  ];

  return (
    <div>
      {/* Demo Profile Quick Bar */}
      <DemoProfileBar navigateToCatalog />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-blue-50/40 to-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-[#0D9488]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t('heroBadge')}</span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                {t('heroTitle')}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {t('heroSubtitle')}
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/find-scholarships"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg sm:text-base"
                >
                  <span>{t('heroCtaFind')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/scholarships"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2540] shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50 sm:text-base"
                >
                  <span>{t('heroCtaBrowse')}</span>
                </Link>
              </div>

              {/* Quick Search Bar + State Filter Pills */}
              <form onSubmit={handleHeroSearchSubmit} className="mt-7 max-w-xl">
                <div className="flex items-center rounded-xl border border-slate-300 bg-white p-1.5 shadow-sm focus-within:border-[#1E40AF] focus-within:ring-2 focus-within:ring-blue-100">
                  <Search className="ml-2.5 h-5 w-5 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('heroQuickSearchPlaceholder')}
                    className="w-full bg-transparent px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] sm:text-sm"
                  >
                    {isTe ? 'వెతకండి' : 'Search'}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {[
                    { value: '', label: t('heroQuickFilterAll') },
                    { value: 'Andhra Pradesh', label: t('heroQuickFilterAP') },
                    { value: 'Telangana', label: t('heroQuickFilterTS') },
                    { value: 'All India', label: t('heroQuickFilterIndia') },
                  ].map((pill) => (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={() => handleQuickStateClick(pill.value)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        selectedStatePill === pill.value
                          ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-[#1E40AF]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </form>
            </div>

            {/* Hero Right Visual Composition: EdTech Dashboard Preview */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A2540] text-white">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#0A2540]">
                        {isTe ? 'అర్హత నివేదిక ప్రివ్యూ' : 'Eligibility Match Preview'}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isTe ? 'తరగతి 1–12 • AP, TS & NSP' : 'Classes 1–12 • AP, TS & NSP'}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{isTe ? 'ధృవీకరించినవి' : 'Verified'}</span>
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0A2540]">
                        NMMSS Merit Scholarship
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                        ₹12,000/yr
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      {isTe
                        ? '8వ తరగతి ఎంపిక పరీక్ష • 9–12 తరగతులకు ఉపకార వేతనం'
                        : 'Class 8 Selection Exam • Payout across Classes 9–12'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="text-[11px] font-medium text-slate-500">Andhra Pradesh</div>
                      <div className="mt-0.5 text-xs font-bold text-[#0A2540]">AP JnanaBhumi</div>
                      <div className="mt-1 text-[11px] font-semibold text-[#0D9488]">
                        Classes 5–10
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="text-[11px] font-medium text-slate-500">Telangana</div>
                      <div className="mt-0.5 text-xs font-bold text-[#0A2540]">TS ePASS (CGG)</div>
                      <div className="mt-1 text-[11px] font-semibold text-[#0D9488]">
                        Classes 5–10
                      </div>
                    </div>
                  </div>

                  {/* Checklist Preview */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0A2540]">
                      <span>{isTe ? 'డాక్యుమెంట్ చెక్‌లిస్ట్' : 'Document Checklist Tracker'}</span>
                      <span className="text-[#0D9488]">4 / 6 Ready</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-2/3 rounded-full bg-[#0D9488]" />
                    </div>
                    <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500">
                      <Lock className="h-3.5 w-3.5 text-[#0D9488]" />
                      <span>
                        {isTe
                          ? 'మీ బ్రౌజర్‌లోనే సురక్షితంగా సేవ్ అవుతుంది'
                          : 'Saved privately in your browser LocalStorage'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Landmark, title: t('trustTitle1'), desc: t('trustDesc1') },
              { icon: ShieldCheck, title: t('trustTitle2'), desc: t('trustDesc2') },
              { icon: Lock, title: t('trustTitle3'), desc: t('trustDesc3') },
              { icon: Languages, title: t('trustTitle4'), desc: t('trustDesc4') },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1E40AF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0A2540]">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E40AF]">
              {t('howItWorksBadge')}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
              {t('howItWorksTitle')}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{t('howItWorksSubtitle')}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: UserPlus,
                title: t('step1Title'),
                desc: t('step1Desc'),
                to: '/find-scholarships',
                cta: isTe ? 'అర్హత ఫారమ్ ప్రారంభించండి' : 'Start 3-Step Wizard',
              },
              {
                icon: CheckCircle2,
                title: t('step2Title'),
                desc: t('step2Desc'),
                to: '/scholarships',
                cta: isTe ? 'కేటలాగ్ చూడండి' : 'Browse Catalog',
              },
              {
                icon: FileCheck2,
                title: t('step3Title'),
                desc: t('step3Desc'),
                to: '/saved',
                cta: isTe ? 'సేవ్ చేసిన చెక్‌లిస్ట్‌లు' : 'Track Saved Checklists',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E40AF] text-white shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A2540]">{step.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  <Link
                    to={step.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8]"
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Government Scholarships */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20" id="featured">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                {t('featuredBadgeFlagship')}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
                {t('featuredTitle')}
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">{t('featuredSubtitle')}</p>
            </div>
            <Link
              to="/scholarships"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF]"
            >
              <span>{t('browseAllCatalogBtn')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredSchemes.map((item) => (
              <div
                key={item.id}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div className="mb-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${item.badgeStyle}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0A2540]">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-500">{item.authority}</p>

                <div className="my-4 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
                  <span className="text-xs font-semibold text-slate-600">{item.amountLabel}</span>
                  <span className="font-display text-base font-extrabold text-[#1E40AF]">
                    {item.amount}
                  </span>
                </div>

                <div className="mb-5 grid grid-cols-1 gap-2.5 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-3">
                  <div>
                    <div className="text-[11px] text-slate-500">{isTe ? 'తరగతులు' : 'Classes'}</div>
                    <div className="mt-0.5 font-semibold text-[#0A2540]">{item.classes}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">{isTe ? 'ఆదాయ పరిమితి' : 'Max Income'}</div>
                    <div className="mt-0.5 font-semibold text-[#0A2540]">{item.income}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">{isTe ? 'లబ్ధిదారులు' : 'Target'}</div>
                    <div className="mt-0.5 font-semibold text-[#0A2540]">{item.target}</div>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleViewFeaturedDetails(item.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                  >
                    {t('featuredViewDetails')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeaturedCheckEligibility(item.demoProfileId)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-blue-300 hover:bg-blue-50"
                  >
                    {t('featuredCheckEligibility')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarship Discovery / Category Section */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E40AF]">
              {t('discoveryBadge')}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
              {t('discoveryTitle')}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{t('discoverySubtitle')}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  to={cat.to}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${cat.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-bold text-[#0A2540] group-hover:text-[#1E40AF]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{cat.desc}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1E40AF]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* AP, Telangana & Central Government Portals Section */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{t('spotlightBadge')}</span>
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
              {t('spotlightTitle')}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{t('spotlightSubtitle')}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                badge: isTe ? 'రాష్ట్ర సంక్షేమం' : 'State Welfare',
                badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
                title: t('spotlightApTitle'),
                desc: t('spotlightApDesc'),
                catalogTo: '/scholarships?state=Andhra+Pradesh',
                catalogLabel: t('spotlightApLink'),
                portalUrl: 'https://jnanabhumi.ap.gov.in',
                portalDomain: 'jnanabhumi.ap.gov.in',
              },
              {
                badge: isTe ? 'రాష్ట్ర సంక్షేమం' : 'State Welfare',
                badgeClass: 'bg-teal-50 text-[#0D9488] border-teal-200',
                title: t('spotlightTsTitle'),
                desc: t('spotlightTsDesc'),
                catalogTo: '/scholarships?state=Telangana',
                catalogLabel: t('spotlightTsLink'),
                portalUrl: 'https://telanganaepass.cgg.gov.in',
                portalDomain: 'telanganaepass.cgg.gov.in',
              },
              {
                badge: isTe ? 'కేంద్ర ప్రభుత్వం' : 'Union Government',
                badgeClass: 'bg-blue-50 text-[#1E40AF] border-blue-200',
                title: t('spotlightCentralTitle'),
                desc: t('spotlightCentralDesc'),
                catalogTo: '/scholarships?state=All+India',
                catalogLabel: t('spotlightCentralLink'),
                portalUrl: 'https://scholarships.gov.in',
                portalDomain: 'scholarships.gov.in',
              },
            ].map((portal) => (
              <div
                key={portal.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${portal.badgeClass}`}
                  >
                    {portal.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0A2540]">
                  {portal.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{portal.desc}</p>

                <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <Link
                    to={portal.catalogTo}
                    className="inline-flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#1E40AF] transition-colors hover:bg-blue-50"
                  >
                    <span>{portal.catalogLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={portal.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0A2540]"
                  >
                    <span>{portal.portalDomain}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Awareness & Social Impact Section */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>{t('safetyBadge')}</span>
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
              {t('impactTitle')}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{t('impactSubtitle')}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Wallet,
                title: t('impactPoint1Title'),
                desc: t('impactPoint1Desc'),
                iconBg: 'bg-blue-50 text-[#1E40AF]',
              },
              {
                icon: ShieldAlert,
                title: t('impactPoint2Title'),
                desc: t('impactPoint2Desc'),
                iconBg: 'bg-amber-50 text-amber-700',
              },
              {
                icon: Lock,
                title: t('impactPoint3Title'),
                desc: t('impactPoint3Desc'),
                iconBg: 'bg-teal-50 text-[#0D9488]',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${card.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A2540]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-gradient-to-br from-[#0A2540] via-[#0F3156] to-[#1E40AF] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {isTe
              ? 'మీకు అర్హత ఉన్న స్కాలర్‌షిప్‌లను తెలుసుకోవడానికి సిద్ధంగా ఉన్నారా?'
              : 'Ready to Discover Your Scholarship Matches?'}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {isTe
              ? 'కేవలం 2 నిమిషాల్లో మీ తరగతి మరియు రాష్ట్ర వివరాలను నమోదు చేసి, ప్రభుత్వ పథకాలను చూడండి.'
              : 'It takes less than 2 minutes. Answer a few simple school questions to see government stipends tailored to your profile.'}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/find-scholarships"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0F766E] sm:text-base"
            >
              <span>{t('btnStartForm')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:text-base"
            >
              <span>{t('navFaq')}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

