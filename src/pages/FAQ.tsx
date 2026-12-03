import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  ChevronDown,
  CircleHelp,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  School,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQ_DATA } from '../data/faq';
import type { FaqItem } from '../types/scholarship';

type FaqCategoryFilter = 'all' | FaqItem['category'];

export function FAQ() {
  const { t, isTe } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqCategoryFilter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories: { id: FaqCategoryFilter; label: string }[] = [
    { id: 'all', label: t('faqCatAll') },
    { id: 'general', label: t('faqCatGeneral') },
    { id: 'eligibility', label: t('faqCatEligibility') },
    { id: 'income', label: t('faqCatIncome') },
    { id: 'documents', label: t('faqCatDocuments') },
    { id: 'portals', label: t('faqCatPortals') },
    { id: 'safety', label: t('faqCatSafety') },
  ];

  const categoryBadgeMap: Record<FaqItem['category'], string> = {
    general: isTe ? 'సాధారణం' : 'General',
    eligibility: isTe ? 'అర్హత & తరగతులు' : 'Eligibility',
    income: isTe ? 'ఆదాయం & సర్టిఫికెట్లు' : 'Income',
    documents: isTe ? 'కావాల్సిన పత్రాలు' : 'Documents',
    portals: isTe ? 'దరఖాస్తు & పోర్టల్స్' : 'Application',
    safety: isTe ? 'భద్రత & మోసాలు' : 'Safety',
  };

  const filteredFaqs = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return FAQ_DATA.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!qLower) return true;
      const question = (isTe ? item.qTe : item.qEn).toLowerCase();
      const answer = (isTe ? item.aTe : item.aEn).toLowerCase();
      return question.includes(qLower) || answer.includes(qLower);
    });
  }, [activeCategory, searchQuery, isTe]);

  const helplines = [
    {
      title: 'National Scholarship Portal (NSP)',
      phone: '0120 - 6619540',
      email: 'helpdesk@nsp.gov.in',
      hours: '24x7 Technical Support',
      focus: 'All India Central Schemes (NMMSS, PM YASASVI, DEPwD)',
      url: 'https://scholarships.gov.in',
    },
    {
      title: 'Andhra Pradesh JnanaBhumi',
      phone: '08645 - 274025 / 1902',
      email: 'jnanabhumi.ap@gov.in',
      hours: '10:30 AM – 5:30 PM (Working days)',
      focus: 'Grama / Ward Sachivalayam Education Assistants',
      url: 'https://jnanabhumi.ap.gov.in',
    },
    {
      title: 'Telangana ePASS (CGG)',
      phone: '040 - 23390228 / 23390229',
      email: 'help.telanganaepass@cgg.gov.in',
      hours: '10:30 AM – 5:00 PM (Working days)',
      focus: 'Centre for Good Governance (CGG), Hyderabad',
      url: 'https://telanganaepass.cgg.gov.in',
    },
    {
      title: 'Ministry of Social Justice & Empowerment',
      phone: '14566 (Toll-Free)',
      email: 'contact@socialjustice.gov.in',
      hours: 'Working Days (Govt Hours)',
      focus: 'SC / OBC / EBC Pre-Matric Schemes',
      url: 'https://socialjustice.gov.in',
    },
    {
      title: 'Ministry of Tribal Affairs (MoTA)',
      phone: '011 - 23381652',
      email: 'tribal-scholarships@gov.in',
      hours: 'Working Days (Govt Hours)',
      focus: 'ST Pre-Matric Welfare & ITDA Guidance',
      url: 'https://tribal.nic.in',
    },
    {
      title: 'DEPwD (Disability Support)',
      phone: '011 - 24369054',
      email: 'www.swavlambancard.gov.in (UDID Card)',
      hours: 'Working Days (Govt Hours)',
      focus: 'Pre-Matric for Divyangjan Students',
      url: 'https://depwd.gov.in',
    },
  ];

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
            <span className="text-white">{t('navFaq')}</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t('faqTitle')}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-blue-100 sm:text-base">{t('faqSubtitle')}</p>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-5 flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 shadow-xs focus-within:border-[#1E40AF] focus-within:ring-2 focus-within:ring-blue-100">
            <Search className="h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(null);
              }}
              placeholder={t('faqSearchPlaceholder')}
              className="w-full bg-transparent px-3 py-1 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenIndex(null);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#1E40AF] bg-[#1E40AF] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#1E40AF]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Accordion */}
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <CircleHelp className="mx-auto mb-3 h-8 w-8 text-slate-400" />
              <p className="font-display text-base font-bold text-[#0A2540]">
                {isTe
                  ? 'సరిపోయే ప్రశ్నలు లేదా సమాధానాలు కనుగొనబడలేదు.'
                  : 'No matching questions found.'}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {isTe
                  ? 'వేరొక కీలకపదంతో ప్రయత్నించండి లేదా "అన్ని విషయాలు" ఎంచుకోండి.'
                  : 'Try another keyword or reset to All Topics.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                const question = isTe ? item.qTe : item.qEn;
                const answer = isTe ? item.aTe : item.aEn;
                const badgeLabel = categoryBadgeMap[item.category];

                return (
                  <div
                    key={item.qEn}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-blue-200 bg-white shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1E40AF]">
                          {badgeLabel}
                        </span>
                        <span className="font-display text-sm font-bold text-[#0A2540] sm:text-base">
                          {question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-sm leading-relaxed text-slate-700">
                            {answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Official Government Helpdesk Directory */}
      <section className="border-t border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#0A2540]">{t('helplineTitle')}</h2>
            <p className="mt-1.5 text-sm text-slate-600">{t('helplineSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {helplines.map((card) => (
              <div
                key={card.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition-all hover:border-blue-200 hover:bg-white hover:shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-[#0A2540]">{card.title}</h3>

                <div className="mt-4 flex-1 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                    <span>
                      <strong className="text-slate-800">Phone:</strong> {card.phone}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E40AF]" />
                    <span className="break-all">
                      <strong className="text-slate-800">Contact:</strong> {card.email}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>
                      <strong className="text-slate-800">Hours:</strong> {card.hours}
                    </span>
                  </div>
                  <div className="pt-1 text-slate-500">
                    <strong className="text-slate-700">Focus:</strong> {card.focus}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-3.5">
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:text-[#1D4ED8]"
                  >
                    <span>Visit Official Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Local Rural Community Support Box */}
          <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#0A2540] to-[#1E40AF] p-6 text-white shadow-lg sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-teal-300">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold">
                {isTe
                  ? 'మీ గ్రామం లేదా పట్టణంలో ప్రత్యక్ష సహాయం కావాలా?'
                  : 'Need In-Person Help in Your Village or Town?'}
              </h3>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-blue-100">
              {isTe
                ? 'మీ వద్ద స్మార్ట్‌ఫోన్ లేదా ఇంటర్నెట్ సదుపాయం లేకపోతే, ఈ ప్రభుత్వ సహాయ కేంద్రాల ద్వారా ఉచిత మార్గదర్శకత్వం పొందవచ్చు:'
                : 'If you do not have internet access or a smartphone at home, you can receive free, certified assistance from these government local centers:'}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-teal-200">
                  <School className="h-4 w-4 shrink-0" />
                  <span>School Headmaster / Principal</span>
                </div>
                <p className="text-xs leading-relaxed text-blue-100">
                  Every government school has an appointed scholarship teacher coordinator. Bring your marksheet and caste certificate for institutional verification.
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-amber-200">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>AP Grama / Ward Sachivalayam</span>
                </div>
                <p className="text-xs leading-relaxed text-blue-100">
                  In Andhra Pradesh, meet your Village/Ward Education &amp; Data Processing Assistant for MeeSeva certificates and JnanaBhumi enrollment.
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-sky-200">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>Telangana MeeSeva &amp; CGG Centers</span>
                </div>
                <p className="text-xs leading-relaxed text-blue-100">
                  In Telangana, visit your nearest MeeSeva franchise or Mandal Revenue Office (MRO) for income certificate issuance and ePASS authentication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

