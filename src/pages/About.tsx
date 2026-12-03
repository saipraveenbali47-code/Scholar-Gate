import { Link } from 'react-router-dom';
import {
  Accessibility,
  AlertTriangle,
  CheckCircle2,
  Code2,
  Cpu,
  FileCheck2,
  Landmark,
  Languages,
  Lock,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function About() {
  const { t, isTe } = useApp();

  const pillars = [
    {
      icon: Lock,
      title: '100% Client-Side Privacy',
      desc: 'No Aadhaar cards, no bank passwords, and no document uploads are ever requested or stored on external servers. All eligibility rules execute locally inside the user’s browser.',
      style: 'bg-blue-50 text-[#1E40AF]',
    },
    {
      icon: Languages,
      title: 'Bilingual Accessibility',
      desc: 'Full English and Telugu (తెలుగు) localization ensures that rural students and Telugu-medium parents can effortlessly navigate requirements, income caps, and certificates.',
      style: 'bg-teal-50 text-[#0D9488]',
    },
    {
      icon: Cpu,
      title: 'Deterministic Rule Engine',
      desc: 'Instead of opaque algorithms, our matching engine strictly uses published government criteria (classes, state residency, caste categories, income ceilings, and school types) with plain-language explanations.',
      style: 'bg-indigo-50 text-indigo-700',
    },
    {
      icon: FileCheck2,
      title: 'Interactive Document Checklists',
      desc: 'Students can track their MeeSeva income certificates, bonafide letters, and bank passbooks with persistent browser checklists that save progress automatically.',
      style: 'bg-emerald-50 text-emerald-700',
    },
    {
      icon: Landmark,
      title: 'Direct Official Linkages',
      desc: 'Direct routing to authentic portals like scholarships.gov.in, jnanabhumi.ap.gov.in, and telanganaepass.cgg.gov.in prevents exploitation by unauthorized middlemen and cyber cafes.',
      style: 'bg-amber-50 text-amber-700',
    },
    {
      icon: Accessibility,
      title: 'Special Support Inclusivity',
      desc: 'Dedicated discovery for students with disabilities (UDID/DEPwD) and children of registered unorganized workers (Beedi rolling, mine workers, cine workers).',
      style: 'bg-slate-100 text-[#0A2540]',
    },
  ];

  const techStack = [
    { name: 'React + TypeScript', role: 'Type-safe component architecture' },
    { name: 'Vite', role: 'Fast modern build & bundling' },
    { name: 'Tailwind CSS', role: 'Responsive mobile-first design system' },
    { name: 'React Router', role: 'Multi-page SPA routing' },
    { name: 'Lucide Icons', role: 'Accessible vector iconography' },
    { name: 'Framer Motion', role: 'Smooth UI micro-interactions' },
    { name: 'LocalStorage API', role: 'Offline-friendly bookmark & checklist persistence' },
    { name: 'JSON + Rule Engine', role: '10 verified schemes & transparent matching' },
  ];

  const teamMembers = [
    {
      initials: 'PL',
      name: 'Project Lead & Architect',
      role: 'System Design & Planning',
      desc: 'Spearheaded overall software architecture, requirements analysis, state navigation workflows, and multi-page application structure.',
      tags: ['Architecture', 'Multi-Page UI', 'Coordination'],
      avatarClass: 'from-[#0A2540] to-[#1E40AF]',
    },
    {
      initials: 'DC',
      name: 'Data Curation Lead',
      role: 'Policy Research & Verification',
      desc: 'Verified official government notifications from NSP, AP Social Welfare Dept, and Telangana BC Welfare to construct verified eligibility criteria.',
      tags: ['AP JnanaBhumi', 'TS ePASS', 'NMMSS Guidelines'],
      avatarClass: 'from-[#0D9488] to-emerald-800',
    },
    {
      initials: 'FE',
      name: 'Frontend Specialist',
      role: 'UI System & UX Engineering',
      desc: 'Implemented clean design tokens, responsive cards, 3-step wizard transitions, and mobile hamburger navigation.',
      tags: ['Design System', 'Mobile First', 'Micro-animations'],
      avatarClass: 'from-violet-600 to-indigo-700',
    },
    {
      initials: 'TL',
      name: 'Regional Localization Lead',
      role: 'Telugu Translation & Usability',
      desc: 'Translated all labels, helpers, and scheme descriptions into colloquial Telugu so rural students and non-English speaking parents can use the tool.',
      tags: ['తెలుగు Localization', 'Rural Accessibility', 'User Testing'],
      avatarClass: 'from-orange-600 to-amber-700',
    },
    {
      initials: 'ME',
      name: 'Matching Engine Developer',
      role: 'Algorithm & Local Storage',
      desc: 'Constructed the deterministic rule engine that evaluates student profiles against criteria, generates transparent rationales, and persists bookmarks.',
      tags: ['Rule Engine', 'LocalStorage API', 'Client State'],
      avatarClass: 'from-sky-600 to-blue-700',
    },
    {
      initials: 'DOC',
      name: 'Documentation & Ethics Lead',
      role: 'Academic Reporting & Integrity',
      desc: 'Compiled the CSP project report, community survey findings, official disclaimers, and project viva demonstration deck.',
      tags: ['CSP Viva Report', 'Ethics Checklist', 'Helpline Directory'],
      avatarClass: 'from-emerald-600 to-teal-700',
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0A2540] to-[#1E40AF] py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-blue-200">
            <Link to="/" className="hover:text-white">
              {t('navHome')}
            </Link>
            <span>/</span>
            <span className="text-white">{t('navAbout')}</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
            {t('aboutTitle')}
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-blue-100 sm:text-base">
            {t('aboutSubtitle')}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* Project Mission */}
        <section className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/80 to-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1E40AF] text-white shadow-sm">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#0A2540] sm:text-2xl">
                {isTe
                  ? 'కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ (CSP) లక్ష్యం'
                  : 'The Community Service Project (CSP) Mission'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                Across rural Andhra Pradesh, Telangana, and the rest of India, secondary school dropout rates peak between Class 8 and Class 10. While both Central and State Governments operate numerous pre-matric stipends (such as NMMSS, AP JnanaBhumi, Telangana ePASS, and PM YASASVI), thousands of deserving students never apply simply because information is fragmented across disparate portals and government gazettes. SCHOLAR GATE bridges this information divide through an open, transparent, and privacy-preserving portal.
              </p>
            </div>
          </div>
        </section>

        {/* Problem Statement & Our Solution */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-6 sm:p-7">
            <div className="mb-3 flex items-center gap-2.5 text-rose-800">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold">The Problem Statement</h2>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              In rural and semi-urban areas of Andhra Pradesh and Telangana, promising school students (Classes 1–12) frequently miss out on government support because:
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {[
                'Students and parents do not know which Central or State schemes they qualify for.',
                'Eligibility rules (income caps, community reservations, exam criteria) are scattered and confusing.',
                'Official notification windows are brief and hard to track.',
                'Families are misled by unofficial agents charging fees or asking for sensitive credentials.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-6 sm:p-7">
            <div className="mb-3 flex items-center gap-2.5 text-[#0D9488]">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold text-[#0A2540]">
                Our Solution &amp; Objectives
              </h2>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              SCHOLAR GATE provides a student-first, zero-fee educational guidance hub built around clear objectives:
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {[
                'Guided 3-step Student Eligibility Wizard without collecting Aadhaar or bank details.',
                'Deterministic rule-based matching engine explaining matched, unmatched, and verification criteria.',
                'Instant English & Telugu (తెలుగు) bilingual switching for students and parents.',
                'Interactive scheme-specific document checklists persisted via browser LocalStorage.',
                'Direct, safe links to official .gov.in and .nic.in application portals.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Core Principles / Key Features */}
        <section>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-[#0A2540]">
              Core Principles &amp; Key Features
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              How SCHOLAR GATE serves students, parents, and community educators ethically and effectively.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${pillar.style}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0A2540]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technology Stack */}
        <section>
          <div className="mb-6 flex items-center gap-2.5">
            <Code2 className="h-6 w-6 text-[#1E40AF]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A2540]">Technology Stack</h2>
              <p className="text-sm text-slate-600">
                Modern client-side architecture with zero backend tracking or database dependencies.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="font-display text-sm font-bold text-[#0A2540]">{tech.name}</div>
                <div className="mt-1 text-xs text-slate-500">{tech.role}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Academic CSP Project Team */}
        <section>
          <div className="mb-6 flex items-center gap-2.5">
            <Users className="h-6 w-6 text-[#0D9488]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A2540]">
                Academic CSP Project Team Roles
              </h2>
              <p className="text-sm text-slate-600">
                Collaborative roles and specialized contributions for project implementation and viva presentation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${member.avatarClass} font-display text-sm font-extrabold text-white shadow-sm`}
                >
                  {member.initials}
                </div>
                <h3 className="font-display text-base font-bold text-[#0A2540]">{member.name}</h3>
                <p className="text-xs font-semibold text-[#1E40AF]">{member.role}</p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {member.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Non-Profit Academic Declaration */}
        <section className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 sm:p-7">
          <h3 className="font-display text-base font-bold text-[#0A2540]">
            Non-Profit Academic Declaration
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            SCHOLAR GATE is developed solely as an academic and community service endeavor. It does not solicit, handle, or store student financial contributions, application fees, or credentials. All final scholarship approvals and fund disbursements are strictly administered by respective Union and State Government Welfare Authorities via Direct Benefit Transfer (DBT).
          </p>
        </section>
      </div>
    </div>
  );
}

