import { Link } from 'react-router-dom';
import { ExternalLink, GraduationCap, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Footer() {
  const { t } = useApp();

  const portalLinks = [
    { name: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in' },
    { name: 'Andhra Pradesh JnanaBhumi', url: 'https://jnanabhumi.ap.gov.in' },
    { name: 'Telangana ePASS', url: 'https://telanganaepass.cgg.gov.in' },
    { name: 'Ministry of Social Justice', url: 'https://socialjustice.gov.in' },
    { name: 'Ministry of Tribal Affairs', url: 'https://tribal.nic.in' },
    { name: 'Dept of Persons with Disabilities', url: 'https://depwd.gov.in' },
  ];

  const navLinks = [
    { to: '/', label: t('navHome') },
    { to: '/find-scholarships', label: t('navFind') },
    { to: '/scholarships', label: t('navBrowse') },
    { to: '/saved', label: t('navSaved') },
    { to: '/faq', label: t('navFaq') },
    { to: '/about', label: t('navAbout') },
  ];

  return (
    <footer className="border-t border-slate-800 bg-[#0A2540] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-4">
            <Link to="/" className="mb-4 inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300 ring-1 ring-white/15">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">{t('brandTitle')}</div>
                <div className="text-xs text-slate-400">{t('brandSubtitle')}</div>
              </div>
            </Link>
            <p className="mb-4 text-sm leading-relaxed text-slate-300/90">
              {t('footerAboutDesc')}
            </p>
            <div className="inline-flex items-center rounded-lg border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs font-medium text-teal-300">
              Andhra Pradesh • Telangana • All India Schemes
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              {t('footerNavTitle')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Official Government Portals */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              {t('footerPortalsTitle')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {portalLinks.map((portal) => (
                <li key={portal.url}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-teal-300"
                  >
                    <span>{portal.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Academic Disclaimer */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              {t('footerDisclaimerTitle')}
            </h4>
            <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 text-xs leading-relaxed text-slate-300">
              <div className="mb-2 flex items-center gap-1.5 font-semibold text-amber-300">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Informational Guidance Only</span>
              </div>
              <p>{t('footerDisclaimerDesc')}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>{t('footerCopyright')}</p>
          <p className="mt-2 sm:mt-0">Data Last Verified: 2026-03-15</p>
        </div>
      </div>
    </footer>
  );
}

